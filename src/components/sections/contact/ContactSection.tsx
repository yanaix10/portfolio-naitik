import { Icon } from "@iconify/react";
import { Reveal } from "../../ui/Reveal.js";
import { ContactForm } from "../../forms/ContactForm.js";
import { profile, socials } from "../../../data/profile.js";
import { icons } from "../../../assets/icons.js";
import { SectionHeader } from "../../ui/SectionHeader.js";

const socialIcons: Record<string, string> = {
  GitHub: icons.github.outline,
  LinkedIn: icons.linkedin.outline,
  LeetCode: icons.leetcode.outline,
  X: icons.x.outline,
};

export function ContactSection() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeader
                label="Contact"
                title="Let's build something great"
                id="contact-heading"
              />
              <p className="t-body mt-6 max-w-lg text-balance">
                Always happy to chat about full-stack engineering, systems
                programming, open-source contributions, or new opportunities.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-col gap-2 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex min-h-10 items-center gap-2.5 text-(--color-ink) font-medium hover:text-(--color-accent) transition-colors w-fit"
                >
                  <Icon
                    icon={icons.mail.outline}
                    height={18}
                    className="text-(--color-ink-faint) group-hover:text-(--color-accent) transition-colors"
                  />
                  <span>{profile.email}</span>
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="group inline-flex min-h-10 items-center gap-2.5 text-(--color-ink-muted) font-medium hover:text-(--color-accent) transition-colors w-fit"
                >
                  <Icon
                    icon={icons.phone.outline}
                    height={18}
                    className="text-(--color-ink-faint) group-hover:text-(--color-accent) transition-colors"
                  />
                  <span>{profile.phone}</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 min-w-11 items-center gap-2 text-sm font-medium text-(--color-ink-muted) hover:text-(--color-accent) transition-colors"
                  >
                    <Icon
                      icon={
                        socialIcons[social.label] ?? icons.arrowOutward.outline
                      }
                      height={social.label === "X" ? 14 : 18}
                      className="text-(--color-ink-faint) group-hover:text-(--color-accent) transition-colors"
                    />
                    {social.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.2}>
              <h3 className="t-label mb-8">Send a message</h3>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
