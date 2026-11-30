import { Handshake, MessageCircle, Send } from "lucide-react";
import { processCopy } from "@/lib/process-copy";
import type { MarketKey } from "@/lib/markets";

const icons = [Send, MessageCircle, Handshake];

export function ProcessIllustration({ market }: { market: MarketKey }) {
  const copy = processCopy[market];

  return (
    <div className="journey-diagram" data-motion="journey" role="img" aria-label={copy.label + ": " + copy.stages.join(", ")}>
      <svg className="journey-route" viewBox="0 0 620 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          className="journey-line"
          d="M410 12 V84 C410 130 365 152 322 152 H224 C177 152 150 181 150 225 V292 C150 337 180 362 224 362 H320 C370 362 400 391 400 434 V504 C400 549 356 564 310 564 V588"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
        <circle className="journey-dot" cx="410" cy="12" r="2" />
        <circle className="journey-dot" cx="410" cy="26" r="1" />
        <circle className="journey-dot" cx="310" cy="574" r="1" />
        <circle className="journey-dot" cx="310" cy="588" r="2" />
        <circle className="journey-dot" cx="310" cy="598" r="1" />
      </svg>
      {copy.stages.map((stage, index) => {
        const Icon = icons[index];
        return <div className="journey-node" data-node={index} data-highlighted={index === 0 ? "true" : "false"} key={stage}>
          <span className="journey-node-icon"><Icon size={18} strokeWidth={1.4} aria-hidden="true" /></span>
          <span className="journey-node-label">{stage}</span>
        </div>;
      })}
    </div>
  );
}
