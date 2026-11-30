import { useNavigate, useRouterState } from "@tanstack/react-router";
import { SiteLink as Link } from "@/components/site-link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Activity, ChevronRight, ExternalLink, FileText, Globe2, ImageIcon, LayoutDashboard, LogOut, Map, Menu, PanelLeftClose, Settings2, X } from "lucide-react";
import { logoutAdminFn } from "@/lib/admin/functions";
import { publicPageUrl, selectedMarket } from "@/lib/admin/presentation";
import styles from "@/styles/admin.module.css";

const groups = [
  { label: "Workspace", items: [{ href: "/admin/overview", label: "Overview", icon: LayoutDashboard }, { href: "/admin/activity", label: "Activity", icon: Activity }] },
  { label: "Content", items: [{ href: "/admin/content", label: "Website content", icon: FileText }, { href: "/admin/media", label: "Media library", icon: ImageIcon }] },
  { label: "Site tools", items: [{ href: "/admin/markets", label: "Markets", icon: Globe2 }, { href: "/admin/settings", label: "Contact & settings", icon: Settings2 }, { href: "/admin/sitemap", label: "SEO & sitemap", icon: Map }] },
] as const;

const adminPaths = groups.flatMap((group) => group.items.map((item) => item.href));
type AdminPath = typeof groups[number]["items"][number]["href"];

export function AdminShell({ email, brand, children }: { email: string; brand: string; children: React.ReactNode }) {
  const location = useRouterState({ select: (state) => state.location });
  const path: AdminPath = adminPaths.includes(location.pathname as AdminPath) ? location.pathname as AdminPath : "/admin/overview";
  const navigate = useNavigate();
  const query = useMemo(() => new URLSearchParams(location.searchStr), [location.searchStr]);
  const [interactive, setInteractive] = useState(false);
  const [signingOut, setSigningOut] = useState(false), [signOutError, setSignOutError] = useState("");
  const selected = query.getAll("market").length === 1 ? query.get("market") : "all";
  const market = selectedMarket(selected ?? undefined) ?? "all";
  const [collapsed, setCollapsed] = useState(false), [mobileOpen, setMobileOpen] = useState(false), [mobile, setMobile] = useState(false);
  const sidebar = useRef<HTMLElement>(null), toggle = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const label = groups.map((group) => group.items.find((item) => item.href === path)?.label).find(Boolean) ?? "Admin";

  useEffect(() => {
    if (!mobileOpen && restoreFocus.current) { toggle.current?.focus(); restoreFocus.current = false; }
  }, [mobileOpen]);

  useEffect(() => {
    const media = window.matchMedia("(max-width:767px)");
    const update = () => { setMobile(media.matches); if (!media.matches) setMobileOpen(false); };
    update(); media.addEventListener("change", update);
    try { setCollapsed(localStorage.getItem("dk-admin-sidebar") === "collapsed"); } catch { /* Optional preference. */ }
    setInteractive(true);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (query.has("market")) { try { localStorage.setItem("dk-admin-market", market); } catch { /* Optional preference. */ } return; }
    try {
      const saved = localStorage.getItem("dk-admin-market");
      if (saved && ["ba", "rs", "si"].includes(saved)) void navigate({ to: path, search: { market: saved }, replace: true });
    } catch { /* Optional preference. */ }
  }, [market, path, query, navigate]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sidebar.current?.querySelector<HTMLElement>("button,a")?.focus();
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") closeMobile();
      if (event.key !== "Tab") return;
      const items = Array.from(sidebar.current?.querySelectorAll<HTMLElement>('a[href],button:not(:disabled)') ?? []);
      const first = items[0], last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", key); };
  }, [mobileOpen]);

  function changeMarket(value: string) {
    if (!interactive) return;
    void navigate({ to: path, search: { market: value } });
  }
  async function signOut() {
    if (!interactive || signingOut) return;
    setSigningOut(true); setSignOutError("");
    try {
      const result = await logoutAdminFn();
      if (!result.ok) throw new Error("Unable to sign out. Please try again.");
      window.location.assign("/admin/login");
    } catch { setSignOutError("Unable to sign out. Please try again."); setSigningOut(false); }
  }
  function toggleNavigation() {
    if (!interactive) return;
    if (mobile) setMobileOpen((open) => !open);
    else setCollapsed((value) => { try { localStorage.setItem("dk-admin-sidebar", value ? "expanded" : "collapsed"); } catch { /* Optional preference. */ } return !value; });
  }
  function closeMobile() { restoreFocus.current = true; setMobileOpen(false); }

  return <div className={[styles.appShell, collapsed ? styles.collapsed : "", mobileOpen ? styles.mobileOpen : ""].join(" ")}>
    <aside id="admin-workspace-navigation" ref={sidebar} className={styles.sidebar} aria-label="Admin navigation" inert={mobile && !mobileOpen} role={mobileOpen ? "dialog" : undefined} aria-modal={mobileOpen || undefined}>
      <div className={styles.sidebarHeader}>
        <Link href={`/admin/overview?market=${market}`} className={styles.brand} aria-label={`${brand} admin`}><span aria-hidden="true">dk.</span><span className={styles.navLabel}>{brand}<small className={styles.brandCaption}>Admin panel</small></span></Link>
        {mobile && <button type="button" className={styles.iconButton} aria-label="Close navigation" disabled={!interactive} onClick={closeMobile}><X size={18} /></button>}
      </div>
      <nav aria-label="Admin sections">{groups.map((group) => <div key={group.label} className={styles.navGroup}>
        <p className={styles.groupLabel}>{group.label}</p>
        {group.items.map(({ href, label: itemLabel, icon: Icon }) => <Link key={href} href={`${href}?market=${market}`} className={styles.navItem} aria-label={itemLabel} title={collapsed ? itemLabel : undefined} aria-current={path === href ? "page" : undefined} onClick={() => setMobileOpen(false)}><Icon size={18} aria-hidden="true" /><span className={styles.navLabel}>{itemLabel}</span></Link>)}
      </div>)}</nav>
      <div className={styles.sidebarFooter}>
        <p className={styles.accountName}>{email}</p>
        <a className={styles.publicLink} href={publicPageUrl(market === "all" ? "ba" : market, "home")} target="_blank" rel="noopener noreferrer" aria-label="View public site"><ExternalLink size={17} aria-hidden="true" /><span className={styles.navLabel}>View public site</span></a>
        <button className={styles.navItem} type="button" aria-label="Sign out" disabled={!interactive || signingOut} onClick={signOut}><LogOut size={17} aria-hidden="true" /><span className={styles.navLabel}>{signingOut ? "Signing out…" : "Sign out"}</span></button>{signOutError && <p className={styles.error} role="alert">{signOutError}</p>}
      </div>
    </aside>
    {mobileOpen && <button className={styles.scrim} type="button" aria-label="Dismiss navigation" tabIndex={-1} disabled={!interactive} onClick={closeMobile} />}
    <div className={styles.inset} inert={mobile && mobileOpen}>
      <header className={styles.topbar}>
        <button ref={toggle} type="button" className={styles.sidebarToggle} disabled={!interactive} onClick={toggleNavigation} aria-label={mobile ? "Open navigation" : "Toggle sidebar"} aria-expanded={mobile ? mobileOpen : !collapsed} aria-controls="admin-workspace-navigation">{mobile ? <Menu size={19} /> : <PanelLeftClose size={19} />}</button>
        <nav className={styles.breadcrumb} aria-label="Breadcrumbs"><span>Admin</span><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{label}</span></nav>
        <div className={styles.marketScope}><select className={styles.marketSelect} aria-label="Change market" disabled={!interactive} value={market} onChange={(event) => changeMarket(event.target.value)}><option value="all">All markets</option><option value="ba">Bosnia & Herzegovina</option><option value="rs">Serbia</option><option value="si">Slovenia</option></select></div>
      </header>
      <main id="admin-main" className={styles.content}>{children}</main>
    </div>
  </div>;
}
