import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

/** Renders a real link when href is set, otherwise a disabled "link coming soon" button. */
export default function LinkButton({ href, label, icon }: { href: string; label: string; icon?: ReactNode }) {
  if (!href) {
    return <span aria-disabled="true" title="Link will be added soon" className="btn btn-ghost cursor-not-allowed !py-2 opacity-50">{icon}{label} (coming soon)</span>;
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2">{icon ?? <ExternalLink size={15} />}{label}</a>;
}
