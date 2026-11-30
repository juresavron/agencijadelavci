import { useEffect, useRef, type MouseEvent } from "react";
import Link from "./site-link";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface MobileNavigationProps {
  id: string;
  label: string;
  navigationLabel: string;
  links: { href: string; label: string; current?: boolean }[];
  contact: { href: string; label: string };
}

export function MobileNavigation({ id, label, navigationLabel, links, contact }: MobileNavigationProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;
    const desktop = window.matchMedia("(min-width: 641px)");

    function close(restoreFocus = false) {
      if (!details?.open) return;
      details.open = false;
      if (restoreFocus) summaryRef.current?.focus();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && details?.open) {
        event.preventDefault();
        close(true);
      }
    }

    function onOutsideInteraction(event: Event) {
      if (event.target instanceof Node && !details?.contains(event.target)) close();
    }

    function onViewportChange() {
      if (desktop.matches) close();
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutsideInteraction);
    document.addEventListener("focusin", onOutsideInteraction);
    desktop.addEventListener("change", onViewportChange);
    onViewportChange();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutsideInteraction);
      document.removeEventListener("focusin", onOutsideInteraction);
      desktop.removeEventListener("change", onViewportChange);
    };
  }, []);

  function closeOnLink(event: MouseEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest("a") && detailsRef.current) detailsRef.current.open = false;
  }

  return <details className="mobile-navigation" ref={detailsRef}>
    <summary className="mobile-menu-toggle" aria-label={label} aria-controls={id} ref={summaryRef}>
      <Menu className="mobile-menu-open-icon" size={21} strokeWidth={1.7} aria-hidden="true" />
      <X className="mobile-menu-close-icon" size={21} strokeWidth={1.7} aria-hidden="true" />
    </summary>
    <nav className="mobile-menu-panel" id={id} aria-label={navigationLabel} onClick={closeOnLink}>
      <ul className="mobile-menu-links">{links.map((link) => <li key={link.href}><Link href={link.href} aria-current={link.current ? "page" : undefined}>{link.label}<ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" /></Link></li>)}</ul>
      <Link className="button button-dark mobile-menu-contact" href={contact.href}>{contact.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>
    </nav>
  </details>;
}
