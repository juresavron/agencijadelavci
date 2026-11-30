import { useEffect, useRef } from "react";

export function ArticleContents({ title, sections }: { title: string; sections: { id: string; title: string }[] }) {
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 801px)");
    const applyBreakpoint = () => {
      if (details.current) details.current.open = desktop.matches;
    };

    // Keep an early native phone toggle intact when hydration arrives.
    if (desktop.matches) applyBreakpoint();
    desktop.addEventListener("change", applyBreakpoint);
    return () => desktop.removeEventListener("change", applyBreakpoint);
  }, []);

  return <details ref={details} className="article-toc">
    <summary>{title}</summary>
    <nav aria-label={title}>
      <ol>{sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
    </nav>
  </details>;
}
