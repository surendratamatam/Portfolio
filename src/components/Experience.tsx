import { MapPin } from "lucide-react";
import { portfolio as p } from "@/data/portfolio";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Professional experience">
      <ol className="relative ml-3 border-l border-line">
        {p.experience.map((e) => (
          <li key={e.company + e.role} className="relative pb-12 pl-8 last:pb-0">
            <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-cyan bg-bg" />
            <article className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold">{e.role}</h3>
                  <p className="gradient-text mt-0.5 w-fit font-medium">{e.company}</p>
                </div>
                <div className="text-right text-sm text-muted">
                  <p className="font-mono">{e.period}</p>
                  {e.location && <p className="mt-1 inline-flex items-center gap-1"><MapPin size={13} />{e.location}</p>}
                </div>
              </div>
              {e.description && <p className="mt-4 text-muted">{e.description}</p>}
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-cyan">
                {e.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">{e.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
