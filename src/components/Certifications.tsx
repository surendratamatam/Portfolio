import { Award, ExternalLink } from "lucide-react";
import { portfolio as p } from "@/data/portfolio";
import Section from "./Section";

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="grid gap-4 md:grid-cols-3">
        {p.certifications.map((c) => (
          <li key={c.title} className="card flex flex-col p-6">
            <Award size={20} className="text-violet" />
            <h3 className="mt-4 font-medium leading-snug">{c.title}</h3>
            {(c.issuer || c.date) && <p className="mt-1 text-sm text-muted">{[c.issuer, c.date].filter(Boolean).join(", ")}</p>}
            {c.credentialId && <p className="mt-3 font-mono text-xs text-muted">Credential ID: {c.credentialId}</p>}
            {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm text-cyan hover:underline">View certificate <ExternalLink size={13} /></a>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
