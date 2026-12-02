import { Icon } from "@iconify/react";
import { icons } from "../../../assets/icons.js";
import type { Role } from "../../../data/experience.js";
import { DateRange } from "./DateRange.js";

interface ExperienceItemProps {
  readonly role: Role;
}

export function ExperienceItem({ role }: ExperienceItemProps) {
  return (
    <article className="py-5 hairline first:border-t-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-display font-semibold text-lg text-(--color-ink)">
          {role.title}
        </h4>
        <span className="t-label text-(--color-ink-faint)">
          <DateRange start={role.start} end={role.end} />
        </span>
      </div>
      <p className="mt-1 text-sm text-(--color-ink-muted)">
        {role.org} · {role.location}
      </p>
      <p className="mt-3 t-body text-sm">{role.description}</p>
      {role.links && role.links.length > 0 && (
        <div className="mt-3.5 flex flex-wrap gap-2">
          {role.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-(--color-line) text-xs font-mono text-(--color-ink-muted) hover:border-(--color-accent) hover:text-(--color-accent) transition-colors whitespace-nowrap"
            >
              <span>{link.text}</span>
              <Icon icon={icons.arrowOutward.outline} height={13} />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
