import { Reveal } from "../../ui/Reveal.js";
import { profile } from "../../../data/profile.js";
import { icons } from "../../../assets/icons.js";
import { SectionHeader } from "../../ui/SectionHeader.js";
import { PillLink } from "../../ui/PillLink.js";

export function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeader
                label="About"
                title="Clean interfaces on top, solid systems underneath"
                id="about-heading"
              />
            </Reveal>
          </div>

          <div className="lg:col-span-8 lg:col-start-6">
            <div className="flex flex-col gap-6">
              {profile.bio.map((paragraph, idx) => (
                <Reveal key={idx} delay={idx * 0.06}>
                  <p className="t-body text-balance">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18}>
              <div className="mt-10 pt-8 hairline">
                <span className="t-label block mb-5">Technical Skills</span>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
                  {profile.skills.map((group) => (
                    <div key={group.label}>
                      <h3 className="text-xs font-mono uppercase tracking-wider text-(--color-ink) font-medium mb-1.5">
                        {group.label}
                      </h3>
                      <p className="text-sm text-(--color-ink-muted) leading-relaxed">
                        {group.items.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-10 pt-8 hairline">
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div className="flex flex-wrap gap-x-10 gap-y-4">
                    <div>
                      <span className="t-label block mb-2">Location</span>
                      <p className="text-(--color-ink) font-medium">
                        {profile.location}
                      </p>
                    </div>
                    <div>
                      <span className="t-label block mb-2">University</span>
                      <p className="text-(--color-ink) font-medium">
                        SRM University AP · CGPA 8.40
                      </p>
                    </div>
                  </div>

                  <PillLink
                    href={profile.cv}
                    download="Naitik_Yadav_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3"
                    icon={icons.download.outline}
                  >
                    Download CV
                  </PillLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
