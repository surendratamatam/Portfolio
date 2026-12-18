"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { portfolio as p, type Project } from "@/data/portfolio";
import { GithubIcon } from "@/lib/icons";
import Section from "./Section";
import LinkButton from "./LinkButton";

function Visual({ project }: { project: Project }) {
  if (project.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" className="h-44 w-full rounded-t-[14px] object-cover" />;
  }
  const hue = project.slug.length * 37;
  return (
    <div role="img" aria-label={`Placeholder visual for ${project.title}`} className="relative h-44 overflow-hidden rounded-t-[14px]" style={{ background: `linear-gradient(135deg, hsl(${215 + (hue % 60)} 70% 18%), hsl(${255 + (hue % 40)} 60% 24%))` }}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "22px 22px" }} />
      <span className="absolute bottom-3 left-4 font-mono text-xs text-white/70">{project.tech.slice(0, 3).join(" · ")}</span>
    </div>
  );
}

function Modal({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; prev?.focus(); };
  }, [onClose]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="proj-title" initial={{ y: 24, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 24, opacity: 0 }}
        onClick={(e) => e.stopPropagation()} className="card max-h-[88vh] w-full max-w-2xl overflow-y-auto !bg-surface outline-none">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-surface p-6">
          <h3 id="proj-title" className="text-xl font-semibold leading-snug">{project.title}</h3>
          <button onClick={onClose} aria-label="Close project details" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line hover:border-cyan"><X size={17} /></button>
        </div>
        <div className="space-y-6 p-6">
          <p className="text-muted">{project.description}</p>
          <div><h4 className="mb-2 font-medium">Key features</h4><ul className="list-disc space-y-1 pl-5 text-sm text-muted marker:text-cyan">{project.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
          <div><h4 className="mb-2 font-medium">Technical implementation</h4><ol className="list-decimal space-y-1 pl-5 text-sm text-muted marker:text-cyan">{project.implementation.map((f) => <li key={f}>{f}</li>)}</ol></div>
          <div><h4 className="mb-2 font-medium">Tech stack</h4><div className="flex flex-wrap gap-2">{project.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div></div>
          <div className="flex flex-wrap gap-3">
            <LinkButton href={project.github} label="GitHub repository" icon={<GithubIcon width={15} height={15} />} />
            <LinkButton href={project.demo} label="Live demo" icon={<ExternalLink size={15} />} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <Section id="projects" title="Featured projects" intro="Machine learning and deep learning work. Repository and demo links appear here once they are added to the data file.">
      <div className="grid gap-6 md:grid-cols-2">
        {p.projects.map((pr) => (
          <article key={pr.slug} className="card flex flex-col overflow-hidden hover:-translate-y-1">
            <Visual project={pr} />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold leading-snug">{pr.title}</h3>
              <p className="mt-2 text-sm text-muted">{pr.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">{pr.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <button onClick={() => setActive(pr)} className="btn btn-primary !py-2" aria-haspopup="dialog">View details</button>
                <LinkButton href={pr.github} label="GitHub" icon={<GithubIcon width={15} height={15} />} />
              </div>
            </div>
          </article>
        ))}
      </div>
      <AnimatePresence>{active && <Modal project={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </Section>
  );
}
