import { createFileRoute, redirect } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { SiteLink as Link } from "@/components/site-link";
import { LoginForm } from "@/components/admin/login-form";
import { getAdminSessionFn } from "@/lib/admin/functions";
import { publicPageUrl } from "@/lib/admin/presentation";
import { markets } from "@/lib/markets";
import styles from "@/styles/admin.module.css";

export const Route = createFileRoute("/admin/login")({
  loader: async () => {
    const state = await getAdminSessionFn();
    if (state.user) throw redirect({ to: "/admin/overview", replace: true });
    return state;
  },
  head: () => ({ meta: [{ title: "Sign in | Dobar korak admin" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: AdminLogin,
});

function AdminLogin() {
  const { configured } = Route.useLoaderData();
  return <main className={styles.loginPage}><section className={styles.loginCard} aria-labelledby="login-title">
    <Link href={publicPageUrl("ba", "home")} className={styles.brand}><ShieldCheck size={24} aria-hidden="true" /><span>{markets.ba.brand}<small className={styles.brandCaption}>Admin panel</small></span></Link>
    <h1 id="login-title" className={styles.sectionTitle}>Sign in</h1>
    <p className={styles.pageDescription}>View the website and market information in one place.</p>
    {configured ? <LoginForm /> : <div className={styles.notice}><h2 className={styles.sectionTitle}>Administrator setup required</h2><p>Connect this website’s own Supabase project and provision an authorized administrator. Account setup is performed outside this panel.</p></div>}
    <p className={styles.fieldHint}>Access is limited to authorized administrators.</p>
  </section></main>;
}
