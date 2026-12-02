import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@iconify/react";
import { icons } from "../../assets/icons.js";
import { Button } from "../ui/Button.js";

type FormStatus = "idle" | "sending" | "sent" | "error";

const TURNSTILE_SCRIPT_SRC =
	"https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const INITIAL_SITE_KEY = (
	import.meta.env.VITE_TURNSTILE_SITE_KEY ?? ""
).trim();

let turnstileScriptPromise: Promise<void> | null = null;

/** Load the Cloudflare Turnstile script once and reuse the in-flight promise. */
function loadTurnstileScript(): Promise<void> {
	if (typeof window === "undefined") {
		return Promise.reject(new Error("Turnstile requires a browser window."));
	}
	if (window.turnstile) {
		return Promise.resolve();
	}
	if (turnstileScriptPromise) {
		return turnstileScriptPromise;
	}

	turnstileScriptPromise = new Promise<void>((resolve, reject) => {
		const existing = document.querySelector<HTMLScriptElement>(
			`script[src="${TURNSTILE_SCRIPT_SRC}"]`,
		);
		if (existing) {
			if (window.turnstile) {
				resolve();
				return;
			}
			existing.addEventListener("load", () => resolve(), { once: true });
			existing.addEventListener(
				"error",
				() => {
					turnstileScriptPromise = null;
					reject(new Error("Failed to load verification script."));
				},
				{ once: true },
			);
			return;
		}

		const script = document.createElement("script");
		script.src = TURNSTILE_SCRIPT_SRC;
		script.async = true;
		script.defer = true;
		script.addEventListener("load", () => resolve(), { once: true });
		script.addEventListener(
			"error",
			() => {
				turnstileScriptPromise = null;
				reject(new Error("Failed to load verification script."));
			},
			{ once: true },
		);
		document.head.appendChild(script);
	});

	return turnstileScriptPromise;
}

const floatingFieldClass =
	"w-full bg-transparent border-0 border-b border-(--color-line) pt-6 pb-2 text-lg text-(--color-ink) placeholder:text-transparent focus:border-(--color-accent) focus:outline-none transition-colors";

const floatingLabelClass =
	"absolute left-0 top-1/2 -translate-y-1/2 text-lg text-(--color-ink-faint) transition-[top,translate,font-size,color] duration-200 pointer-events-none peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-(--color-accent) peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:translate-y-0 peer-not-placeholder-shown:text-xs";

const floatingTextareaLabelClass =
	"absolute left-0 top-2 text-lg text-(--color-ink-faint) transition-[font-size,color] duration-200 pointer-events-none peer-focus:text-xs peer-focus:text-(--color-accent) peer-not-placeholder-shown:text-xs";

export function ContactForm() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");
	const [honeypot, setHoneypot] = useState("");
	const [siteKey, setSiteKey] = useState(INITIAL_SITE_KEY);
	const [turnstileToken, setTurnstileToken] = useState("");
	const [turnstileReady, setTurnstileReady] = useState(false);
	const [status, setStatus] = useState<FormStatus>("idle");
	const [feedback, setFeedback] = useState("");

	const startedAtRef = useRef(Date.now());
	const widgetContainerRef = useRef<HTMLDivElement | null>(null);
	const widgetIdRef = useRef<string | null>(null);

	const sending = status === "sending";

	// Fetch runtime Turnstile site key when not baked in at build time.
	useEffect(() => {
		if (INITIAL_SITE_KEY) return;
		let cancelled = false;

		fetch("/api/contact", { headers: { accept: "application/json" } })
			.then((res) => (res.ok ? res.json() : null))
			.then((data: { turnstileSiteKey?: string } | null) => {
				if (!cancelled && typeof data?.turnstileSiteKey === "string") {
					const trimmed = data.turnstileSiteKey.trim();
					if (trimmed) setSiteKey(trimmed);
				}
			})
			.catch(() => {
				// Ignore config probe failures in static local dev without Functions.
			});

		return () => {
			cancelled = true;
		};
	}, []);

	// Mount Cloudflare Turnstile once a site key is configured.
	useEffect(() => {
		if (!siteKey) return;
		let cancelled = false;

		loadTurnstileScript()
			.then(() => {
				if (cancelled || !widgetContainerRef.current || !window.turnstile) {
					return;
				}
				widgetIdRef.current = window.turnstile.render(
					widgetContainerRef.current,
					{
						sitekey: siteKey,
						theme: "light",
						callback: (token) => setTurnstileToken(token),
						"expired-callback": () => setTurnstileToken(""),
						"error-callback": () => setTurnstileToken(""),
					},
				);
				setTurnstileReady(true);
			})
			.catch(() => {
				if (!cancelled) {
					setTurnstileReady(false);
				}
			});

		return () => {
			cancelled = true;
			if (widgetIdRef.current && window.turnstile) {
				window.turnstile.remove(widgetIdRef.current);
				widgetIdRef.current = null;
			}
		};
	}, [siteKey]);

	function resetTurnstile() {
		setTurnstileToken("");
		if (widgetIdRef.current && window.turnstile) {
			window.turnstile.reset(widgetIdRef.current);
		}
	}

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (sending) return;

		const trimmedName = name.trim();
		const trimmedEmail = email.trim();
		const trimmedMessage = message.trim();

		if (!trimmedName || !trimmedEmail || !trimmedMessage) {
			setStatus("error");
			setFeedback("Name, email, and message are required.");
			return;
		}

		if (siteKey && !turnstileToken) {
			setStatus("error");
			setFeedback(
				turnstileReady
					? "Please complete the verification check and try again."
					: "Verification check is still loading or blocked. Please wait a moment and try again.",
			);
			return;
		}

		setStatus("sending");
		setFeedback("");

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					name: trimmedName,
					email: trimmedEmail,
					message: trimmedMessage,
					honeypot,
					startedAt: startedAtRef.current,
					turnstileToken,
				}),
			});

			const data = await response.json().catch(() => null);

			if (!response.ok || !data?.ok) {
				throw new Error(
					data?.error ?? "Something went wrong. Please try again.",
				);
			}

			setName("");
			setEmail("");
			setMessage("");
			startedAtRef.current = Date.now();
			resetTurnstile();
			setStatus("sent");
			setFeedback(
				"Thanks! Your message is on its way. I'll get back to you soon.",
			);
		} catch (error) {
			resetTurnstile();
			setStatus("error");
			setFeedback(
				error instanceof Error
					? error.message
					: "Something went wrong. Please try again.",
			);
		}
	}

	return (
		<form onSubmit={handleSubmit} className="flex flex-col gap-8">
			{/* Honeypot: visually off-screen without display:none so bots interact while humans never see it */}
			<div
				aria-hidden="true"
				className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
			>
				<label htmlFor="contact-website">Website</label>
				<input
					id="contact-website"
					name="website"
					type="text"
					tabIndex={-1}
					autoComplete="off"
					value={honeypot}
					onChange={(event) => setHoneypot(event.target.value)}
				/>
			</div>

			<div className="relative">
				<input
					id="contact-name"
					name="name"
					type="text"
					autoComplete="name"
					autoCapitalize="words"
					enterKeyHint="next"
					required
					placeholder=" "
					value={name}
					onChange={(event) => setName(event.target.value)}
					className={`${floatingFieldClass} peer`}
				/>
				<label htmlFor="contact-name" className={floatingLabelClass}>
					Name
				</label>
			</div>

			<div className="relative">
				<input
					id="contact-email"
					name="email"
					type="email"
					autoComplete="email"
					autoCapitalize="none"
					inputMode="email"
					spellCheck={false}
					enterKeyHint="next"
					required
					placeholder=" "
					value={email}
					onChange={(event) => setEmail(event.target.value)}
					className={`${floatingFieldClass} peer`}
				/>
				<label htmlFor="contact-email" className={floatingLabelClass}>
					Email
				</label>
			</div>

			<div className="relative">
				<textarea
					id="contact-message"
					name="message"
					rows={5}
					autoComplete="off"
					enterKeyHint="send"
					required
					placeholder=" "
					value={message}
					onChange={(event) => setMessage(event.target.value)}
					data-lenis-prevent
					className={`${floatingFieldClass} peer resize-none`}
				/>
				<label htmlFor="contact-message" className={floatingTextareaLabelClass}>
					Message
				</label>
			</div>

			{siteKey && (
				<div
					ref={widgetContainerRef}
					className="min-h-0"
					aria-label="Human verification"
				/>
			)}

			<div className="flex flex-col gap-4">
				<Button
					type="submit"
					disabled={sending}
					className="px-6 py-3"
				>
					{sending ? (
						<>
							<span
								className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
								aria-hidden="true"
							/>
							Sending…
						</>
					) : (
						"Send message"
					)}
				</Button>

				<p
					role="status"
					aria-live="polite"
					className={`flex items-center gap-2 text-sm ${
						status === "error"
							? "text-(--color-accent)"
							: "text-(--color-ink-muted)"
					}`}
				>
					{status === "sent" && (
						<Icon icon={icons.check.outline} height={16} />
					)}
					{feedback}
				</p>
			</div>
		</form>
	);
}
