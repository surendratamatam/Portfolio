import { GraduationCap } from "lucide-react";
import { portfolio as p } from "@/data/portfolio";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="grid gap-4 md:grid-cols-3">
        {p.education.map((e) => (
          <li key={e.degree} className="card p-6">
            <GraduationCap size={20} className="text-cyan" />
            <h3 className="mt-4 font-medium leading-snug">{e.degree}</h3>
            <p className="mt-1 text-sm text-muted">{e.school}</p>
            <p className="mt-4 text-sm"><span className="font-mono">{e.score}</span></p>
            <p className="mt-1 text-sm text-muted">{e.period}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
