import { ArrowUp, Mail } from "lucide-react";
import { portfolio as p } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/lib/icons";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-10 sm:px-8">
        <div>
          <p className="font-medium">{p.person.name}</p>
          <p className="mt-1 text-sm text-muted">{p.person.title}</p>
          <p className="mt-3 text-xs text-muted">© {new Date().getFullYear()} {p.person.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <a href={p.person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted hover:text-fg"><LinkedinIcon width={19} height={19} /></a>
          <a href={p.person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted hover:text-fg"><GithubIcon width={19} height={19} /></a>
          <a href={`mailto:${p.person.email}`} aria-label="Email" className="text-muted hover:text-fg"><Mail size={19} /></a>
          <a href="#home" className="btn btn-ghost ml-2 !py-2"><ArrowUp size={15} />Back to top</a>
        </div>
      </div>
    </footer>
  );
}
