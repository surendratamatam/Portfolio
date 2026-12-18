"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { portfolio as p } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/lib/icons";
import NeuralCanvas from "./NeuralCanvas";

const stages = ["Ingest", "Chunk", "Embed", "Retrieve", "Generate", "Evaluate"];

function Typed({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(words[0].length); return; }
    const w = words[i];
    const t = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI((i + 1) % words.length); }
    }, !del && n === w.length ? 1400 : del ? 35 : 70);
    return () => clearTimeout(t);
  }, [n, del, i, words]);
  return <span className="text-cyan">{words[i].slice(0, n)}<span className="caret">|</span></span>;
}

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <NeuralCanvas />
        <div className="absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full blur-3xl" style={{ background: "var(--glow)" }} />
        <div className="absolute -right-32 top-40 h-[26rem] w-[26rem] rounded-full blur-3xl" style={{ background: "color-mix(in srgb, var(--violet) 20%, transparent)" }} />
        <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: "linear-gradient(to top, var(--bg), transparent)" }} />
      </div>
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            <span className="text-fg">{p.person.title}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={14} />{p.person.location}</span>
          </p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            <span className="gradient-text">Building Intelligent Solutions</span> with AI &amp; Machine Learning.
          </motion.h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{p.hero.intro}</p>
          <p className="mt-4 font-mono text-sm text-muted">Currently exploring: <Typed words={p.hero.typedRoles} /></p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">Explore projects <ArrowRight size={16} /></a>
            <a href={p.site.resumePath} download className="btn btn-ghost"><Download size={16} />Download resume</a>
          </div>
          <div className="mt-8 flex gap-3">
            {[
              { href: p.person.github, label: "GitHub", icon: <GithubIcon width={18} height={18} /> },
              { href: p.person.linkedin, label: "LinkedIn", icon: <LinkedinIcon width={18} height={18} /> },
              { href: `mailto:${p.person.email}`, label: "Email", icon: <Mail size={18} /> },
            ].map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-cyan hover:text-fg">{s.icon}</a>
            ))}
          </div>
        </div>

        <div className="card glass p-6" role="img" aria-label="Diagram of a RAG workflow: ingest, chunk, embed, retrieve, generate, evaluate">
          <p className="font-mono text-xs text-muted">rag_workflow.py</p>
          <ol className="mt-5">
            {stages.map((s, idx) => (
              <li key={s}>
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .4 + idx * .12 }} className="flex items-center gap-3 rounded-lg border border-line bg-surface2 px-4 py-3">
                  <span className="h-2 w-2 rounded-full bg-cyan" />
                  <span className="font-mono text-sm">{s}</span>
                </motion.div>
                {idx < stages.length - 1 && <div className="mx-auto h-5 w-[2px]" style={{ background: "linear-gradient(var(--line), var(--cyan), var(--line))" }} />}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-xs text-muted">The workflow I work with day to day: documents in, grounded and evaluated answers out.</p>
        </div>
      </div>
    </section>
  );
}
