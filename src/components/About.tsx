import { portfolio as p } from "@/data/portfolio";
import Section from "./Section";

export default function About() {
  const a = p.about;
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-5 leading-relaxed text-muted">
          {a.summary.map((t) => <p key={t}>{t}</p>)}
          <p><span className="text-fg">Also familiar with:</span> {a.familiarWith}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {p.person.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.person.photo} alt={`Portrait of ${p.person.name}`} className="h-56 w-full rounded-xl object-cover" loading="lazy" />
          )}
          {[
            ["AI/ML engineering focus", a.focus],
            ["Professional background", a.background],
            ["Career interests", a.careerInterests],
          ].map(([h, t]) => (
            <div key={h} className="card p-5"><h3 className="font-medium">{h}</h3><p className="mt-1.5 text-sm text-muted">{t}</p></div>
          ))}
          <div className="card p-5">
            <h3 className="font-medium">Technical interests</h3>
            <div className="mt-3 flex flex-wrap gap-2">{a.interests.map((i) => <span key={i} className="tag">{i}</span>)}</div>
          </div>
        </div>
      </div>
    </Section>
  );
}
