import { Hammer } from "lucide-react";
import { portfolio as p } from "@/data/portfolio";
import Section from "./Section";
import LinkButton from "./LinkButton";

export default function GenAIShowcase() {
  const g = p.genaiShowcase;
  return (
    <Section id="genai" title={g.heading} intro={g.intro}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {g.items.map((i) => (
          <li key={i.title} className="card flex flex-col border-dashed p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-medium leading-snug">{i.title}</h3>
              <span className={`tag shrink-0 ${i.status === "coming-soon" ? "" : "!border-cyan !text-cyan"}`}>
                {i.status === "coming-soon" ? <><Hammer size={12} className="mr-1 self-center" />Coming soon</> : "Completed"}
              </span>
            </div>
            {i.status === "completed" && (
              <div className="mt-4 flex flex-wrap gap-2">
                <LinkButton href={i.github} label="GitHub" />
                <LinkButton href={i.demo} label="Demo" />
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
