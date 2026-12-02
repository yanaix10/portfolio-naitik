import { Icon } from "@iconify/react";
import { Reveal } from "../../ui/Reveal.js";
import { projects } from "../../../data/projects.js";
import { icons } from "../../../assets/icons.js";
import { SectionHeader } from "../../ui/SectionHeader.js";

const selectedSlugs = ["skillsphere", "doodle-io", "mini-redis", "hey"] as const;

export function WorkSection() {
  const selected = selectedSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean);

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container-main">
        <Reveal className="mb-8">
          <SectionHeader
            label="Selected Work"
            title="Projects worth sharing"
            id="work-heading"
          />
        </Reveal>

        <div className="flex flex-col">
          {selected.map((project, idx) =>
            project ? (
              <Reveal key={project.slug} delay={idx * 0.06}>
                <article className="group hairline first:border-t-0 py-5 sm:py-6">
                  <div className="grid sm:grid-cols-12 gap-4 sm:gap-8 items-start">
                    <div className="sm:col-span-1">
                      <span className="t-label">0{idx + 1}</span>
                    </div>

                    <div className="sm:col-span-5">
                      <h3 className="font-display font-semibold text-2xl sm:text-3xl text-(--color-ink)">
                        <a
                          href={project.demo ?? project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-(--color-accent) transition-colors focus-visible:text-(--color-accent)"
                          aria-label={`${project.title}: ${project.tagline}`}
                        >
                          {project.title}
                        </a>
                      </h3>
                      <p className="t-body mt-2 text-balance">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="sm:col-span-4 sm:col-start-7">
                      <span className="t-label block mb-1">Stack</span>
                      <p className="text-sm text-(--color-ink-muted)">
                        {project.tech.join(" · ")}
                      </p>
                    </div>

                    <div className="sm:col-span-2 flex sm:flex-col sm:items-end gap-4 sm:gap-2">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-(--color-ink) hover:text-(--color-accent) transition-colors"
                          aria-label={`${project.title} live demo`}
                        >
                          <span>Live</span>
                          <Icon icon={icons.arrowOutward.outline} height={18} />
                        </a>
                      )}
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-(--color-ink-muted) hover:text-(--color-accent) transition-colors"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <span>GitHub</span>
                          <Icon icon={icons.arrowOutward.outline} height={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
