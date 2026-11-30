import { BriefcaseBusiness, Compass, FileText, FolderOpen } from "lucide-react";
import { serviceCopy } from "@/lib/service-copy";
import type { MarketKey } from "@/lib/markets";

const rowIcons = [Compass, FolderOpen, BriefcaseBusiness];

export function ServiceIllustration({ market }: { market: MarketKey }) {
  const copy = serviceCopy[market];

  return (
    <div className="service-illustration" role="img" aria-label={copy.visualLabel}>
      <div className="service-visual-base">
        <p className="service-visual-caption"><FileText size={16} strokeWidth={1.4} aria-hidden="true" /><span>{copy.visualNote}</span></p>
        <p className="service-visual-title">{copy.visualHeading}</p>
      </div>
      <div className="service-visual-panel">
        {copy.visualRows.map((row, index) => {
          const Icon = rowIcons[index];
          return (
            <div className="service-visual-row" data-accent={index === 0 ? "true" : "false"} key={row.label}>
              <Icon size={16} strokeWidth={1.4} aria-hidden="true" />
              <div className="service-visual-row-copy">
                <span className="service-visual-row-label">{row.label}</span>
                <span className="service-visual-row-value">{row.value}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
