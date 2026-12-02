import { Icon } from "@iconify/react";
import { Reveal } from "../../ui/Reveal.js";
import { experience } from "../../../data/experience.js";
import { profile } from "../../../data/profile.js";
import { icons } from "../../../assets/icons.js";
import { SectionHeader } from "../../ui/SectionHeader.js";
import { ExperienceItem } from "./ExperienceItem.js";

export function ExperienceSection() {
  const work = experience.filter((r) => r.kind === "work");

  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-heading"
    >
      <div className="container-main">
        <Reveal className="mb-12">
          <SectionHeader
            label="Experience"
            title="Where I've put my energy"
            id="experience-heading"
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Open Source & Engineering Work */}
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <h3 className="t-label">
                Open Source Software Contributor · Remote
              </h3>
            </Reveal>
            <div className="flex flex-col">
              {work.map((role, idx) => (
                <Reveal key={role.id} delay={0.1 + idx * 0.06}>
                  <ExperienceItem role={role} />
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education & Credentials */}
          <div className="lg:col-span-4 flex flex-col gap-10">
            <div>
              <Reveal delay={0.18}>
                <h3 className="t-label">Education</h3>
              </Reveal>
              <div className="flex flex-col">
                {profile.education.map((edu, idx) => (
                  <Reveal key={edu.school} delay={0.18 + idx * 0.06}>
                    <article className="py-5 hairline first:border-t-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display font-semibold text-lg text-(--color-ink)">
                          {edu.school}
                        </h4>
                        <span className="t-label text-(--color-ink-faint)">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-(--color-ink-muted)">
                        {edu.location}
                      </p>
                      <p className="mt-2.5 text-sm text-(--color-ink-muted) leading-relaxed">
                        {edu.degree}
                      </p>
                      <p className="mt-1 text-sm font-medium text-(--color-ink)">
                        {edu.details}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <Reveal delay={0.28}>
                <h3 className="t-label">Certifications</h3>
              </Reveal>
              <div className="flex flex-col">
                {profile.credentials.map((cred, idx) => (
                  <Reveal key={cred.title} delay={0.28 + idx * 0.06}>
                    <article className="py-4 hairline first:border-t-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-display font-semibold text-base text-(--color-ink)">
                          {cred.href ? (
                            <a
                              href={cred.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-(--color-accent) transition-colors"
                            >
                              {cred.title}
                              <Icon
                                icon={icons.arrowOutward.outline}
                                height={15}
                                className="inline-block align-text-bottom ml-1 text-(--color-accent)"
                              />
                            </a>
                          ) : (
                            cred.title
                          )}
                        </h4>
                        <span className="t-label text-(--color-ink-faint) shrink-0">
                          {cred.year}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-(--color-ink-muted)">
                        {cred.issuer}
                      </p>
                      {cred.detail && (
                        <p className="mt-2 text-sm text-(--color-ink-muted) leading-relaxed">
                          {cred.detail}
                        </p>
                      )}
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
