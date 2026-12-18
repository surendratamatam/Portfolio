import { BarChart3, Brain, Cloud, Code2, Database, Server, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { portfolio as p } from "@/data/portfolio";
import Section from "./Section";

const icons: Record<string, LucideIcon> = { code: Code2, chart: BarChart3, brain: Brain, sparkles: Sparkles, database: Database, server: Server, cloud: Cloud, check: ShieldCheck };

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="Grouped by what I use them for. No proficiency percentages, just the tools and concepts I work with.">
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {p.skills.map((s) => {
          const Icon = icons[s.icon] ?? Code2;
          return (
            <li key={s.category} className="card group p-6 hover:-translate-y-1">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface2 text-cyan transition-colors group-hover:text-violet"><Icon size={18} /></span>
                <h3 className="font-medium">{s.category}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">{s.items.map((i) => <span key={i} className="tag">{i}</span>)}</div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
