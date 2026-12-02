/**
 * Contact form endpoints: GET & POST /api/contact
 *
 * Runs as a Cloudflare Pages Function. Validates the submission, enforces
 * origin checks, honeypot/timing anti-bot checks, edge rate limiting, and
 * optional Cloudflare Turnstile verification before forwarding to Resend.
 *
 * Required environment variable:
 *   RESEND_API_KEY: from https://resend.com/api-keys
 *
 * Recommended anti-spam environment variables:
 *   TURNSTILE_SITE_KEY: public Cloudflare Turnstile site key
 *   TURNSTILE_SECRET_KEY: secret Cloudflare Turnstile key (from Cloudflare dashboard)
 *
 * Optional environment variables:
 *   CONTACT_TO_EMAIL: destination inbox (default: naitik.yadav641@gmail.com)
 *   CONTACT_FROM_EMAIL: verified sender (default: Portfolio <onboarding@resend.dev>)
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TURNSTILE_VERIFY_ENDPOINT =
	"https://challenges.cloudflare.com/turnstile/v0/siteverify";

const RATE_LIMIT_WINDOW_SECONDS = 10 * 60; // 10 minutes
const RATE_LIMIT_WINDOW_MS = RATE_LIMIT_WINDOW_SECONDS * 1000;
const RATE_LIMIT_MAX_REQUESTS = 4;
const MIN_SUBMIT_ELAPSED_MS = 1500;
const MAX_FIELD_LENGTHS = { name: 100, email: 254, message: 5000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// In-memory rate-limit fallback when Cloudflare Cache API is unavailable.
const requestLog = new Map();

function jsonResponse(body, status = 200, extraHeaders = {}) {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"content-type": "application/json",
			...extraHeaders,
		},
	});
}

function escapeHtml(value) {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#039;");
}

function isSameOrigin(request) {
	let expectedOrigin;
	try {
		expectedOrigin = new URL(request.url).origin;
	} catch {
		return false;
	}

	const origin = request.headers.get("origin");
	if (origin) {
		return origin === expectedOrigin;
	}

	const referer = request.headers.get("referer");
	if (referer) {
		try {
			return new URL(referer).origin === expectedOrigin;
		} catch {
			return false;
		}
	}

	return false;
}

function isOverMemoryRateLimit(ip, now) {
	const windowStart = now - RATE_LIMIT_WINDOW_MS;
	const recent = (requestLog.get(ip) ?? []).filter((time) => time > windowStart);
	recent.push(now);
	requestLog.set(ip, recent);

	// Opportunistic cleanup so the map cannot grow unboundedly.
	if (requestLog.size > 1000) {
		for (const [key, times] of requestLog) {
			if (times.every((time) => time <= windowStart)) {
				requestLog.delete(key);
			}
		}
	}

	return recent.length > RATE_LIMIT_MAX_REQUESTS;
}

async function isOverEdgeCacheRateLimit(ip, now) {
	if (typeof caches === "undefined" || !caches.default) {
		return false;
	}

	try {
		const cacheKey = new Request(
			`https://rate-limit.internal/contact?ip=${encodeURIComponent(ip)}`,
		);
		const existing = await caches.default.match(cacheKey);
		let count = 0;
		let resetAt = now + RATE_LIMIT_WINDOW_MS;

		if (existing) {
			const record = await existing.json().catch(() => null);
			if (
				record &&
				typeof record.count === "number" &&
				typeof record.resetAt === "number" &&
				record.resetAt > now
			) {
				count = record.count;
				resetAt = record.resetAt;
			}
		}

		const nextCount = count + 1;
		const ttlSeconds = Math.max(
			1,
			Math.ceil((resetAt - now) / 1000),
		);

		await caches.default.put(
			cacheKey,
			new Response(JSON.stringify({ count: nextCount, resetAt }), {
				headers: {
					"content-type": "application/json",
					"cache-control": `public, max-age=${ttlSeconds}`,
				},
			}),
		);

		return nextCount > RATE_LIMIT_MAX_REQUESTS;
	} catch (error) {
		console.warn("Edge cache rate-limit fallback:", error);
		return false;
	}
}

async function isRateLimited(ip) {
	const now = Date.now();
	const memoryLimited = isOverMemoryRateLimit(ip, now);
	const cacheLimited = await isOverEdgeCacheRateLimit(ip, now);
	return memoryLimited || cacheLimited;
}

function isValidSubmitTiming(startedAt, now = Date.now()) {
	if (typeof startedAt !== "number" || !Number.isFinite(startedAt)) {
		return false;
	}
	const elapsed = now - startedAt;
	return elapsed >= MIN_SUBMIT_ELAPSED_MS && startedAt <= now + 60_000;
}

async function verifyTurnstile(secretKey, token, ip) {
	if (typeof token !== "string" || !token.trim()) {
		return {
			ok: false,
			status: 400,
			error: "Please complete the verification check and try again.",
		};
	}

	try {
		const response = await fetch(TURNSTILE_VERIFY_ENDPOINT, {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				secret: secretKey,
				response: token.trim(),
				remoteip: ip,
			}),
			signal: AbortSignal.timeout(10_000),
		});

		const result = await response.json().catch(() => null);
		if (!response.ok || !result?.success) {
			console.warn("Turnstile verification rejected:", result?.["error-codes"]);
			return {
				ok: false,
				status: 403,
				error: "Verification check failed. Please retry and submit again.",
			};
		}

		return { ok: true };
	} catch (error) {
		console.error("Turnstile verification error:", error);
		return {
			ok: false,
			status: 502,
			error: "Unable to verify request right now. Please try again later.",
		};
	}
}

function extractSenderAddress(configuredFrom) {
	const match = /<([^>]+)>/.exec(configuredFrom);
	return (match ? match[1] : configuredFrom).trim();
}

function sanitizeDisplayName(value) {
	return value
		.replace(/[\r\n"\\<>]/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

async function sendEmail(env, { name, email, message }) {
	const to = env.CONTACT_TO_EMAIL || "naitik.yadav641@gmail.com";
	const configuredFrom =
		env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
	const senderAddress = extractSenderAddress(configuredFrom);
	// Keep header injection out of the subject line and display name.
	const safeName = name.replace(/[\r\n]+/g, " ");
	const displayName = sanitizeDisplayName(`${safeName} (${email})`);
	const from = displayName
		? `"${displayName}" <${senderAddress}>`
		: configuredFrom;

	const body = {
		from,
		to: [to],
		reply_to: email,
		subject: `New message from ${safeName} via naitikyadav.pages.dev`,
		text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
		html: `
				<h2>New message from your portfolio</h2>
				<p><strong>Name:</strong> ${escapeHtml(name)}</p>
				<p><strong>Email:</strong> ${escapeHtml(email)}</p>
				<p><strong>Message:</strong></p>
				<p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
			`,
	};

	const response = await fetch(RESEND_ENDPOINT, {
		method: "POST",
		headers: {
			authorization: `Bearer ${env.RESEND_API_KEY}`,
			"content-type": "application/json",
		},
		body: JSON.stringify(body),
		signal: AbortSignal.timeout(10_000),
	});

	if (!response.ok) {
		console.error(`Resend request failed with status ${response.status}`);
		return false;
	}
	return true;
}

export function onRequestGet(context) {
	const siteKey =
		typeof context.env?.TURNSTILE_SITE_KEY === "string"
			? context.env.TURNSTILE_SITE_KEY.trim()
			: "";

	return jsonResponse(
		{ ok: true, turnstileSiteKey: siteKey },
		200,
		{ "cache-control": "no-store" },
	);
}

export async function onRequestPost(context) {
	const { request, env } = context;

	if (!env.RESEND_API_KEY) {
		console.error("RESEND_API_KEY is not configured");
		return jsonResponse(
			{ error: "The contact form is not configured yet. Please email me directly." },
			500,
		);
	}

	if (!isSameOrigin(request)) {
		return jsonResponse({ error: "Invalid request origin." }, 403);
	}

	const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
	if (await isRateLimited(ip)) {
		return jsonResponse(
			{ error: "Too many messages sent recently. Please try again in a few minutes." },
			429,
		);
	}

	let payload;
	try {
		payload = await request.json();
	} catch {
		return jsonResponse({ error: "Invalid request body." }, 400);
	}

	if (!payload || typeof payload !== "object") {
		return jsonResponse({ error: "Invalid request body." }, 400);
	}

	// Honeypot field: bots fill it in, humans never see it. Drop silently.
	if (payload.honeypot) {
		return jsonResponse({ ok: true });
	}

	if (!isValidSubmitTiming(payload.startedAt)) {
		return jsonResponse(
			{ error: "Please wait a moment before sending your message." },
			400,
		);
	}

	const name = typeof payload.name === "string" ? payload.name.trim() : "";
	const email = typeof payload.email === "string" ? payload.email.trim() : "";
	const message =
		typeof payload.message === "string" ? payload.message.trim() : "";

	if (!name || !email || !message) {
		return jsonResponse(
			{ error: "Name, email, and message are required." },
			400,
		);
	}

	if (!EMAIL_PATTERN.test(email)) {
		return jsonResponse(
			{ error: "Please provide a valid email address." },
			400,
		);
	}

	if (
		name.length > MAX_FIELD_LENGTHS.name ||
		email.length > MAX_FIELD_LENGTHS.email ||
		message.length > MAX_FIELD_LENGTHS.message
	) {
		return jsonResponse(
			{ error: "Your message is too long. Please shorten it." },
			400,
		);
	}

	if (env.TURNSTILE_SECRET_KEY) {
		const verification = await verifyTurnstile(
			env.TURNSTILE_SECRET_KEY,
			payload.turnstileToken,
			ip,
		);
		if (!verification.ok) {
			return jsonResponse(
				{ error: verification.error },
				verification.status,
			);
		}
	}

	try {
		const sent = await sendEmail(env, { name, email, message });
		if (!sent) {
			return jsonResponse(
				{ error: "Something went wrong sending your message. Please try again later." },
				502,
			);
		}
	} catch (error) {
		console.error("Failed to send email:", error);
		return jsonResponse(
			{ error: "Something went wrong sending your message. Please try again later." },
			502,
		);
	}

	return jsonResponse({ ok: true });
}
