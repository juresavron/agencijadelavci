import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { loginAdminFn } from "@/lib/admin/functions";
import styles from "@/styles/admin.module.css";

export function LoginForm() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);
  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!interactive || pending) return;
    const data = new FormData(event.currentTarget);
    setPending(true); setError("");
    try {
      const result = await loginAdminFn({ data: { email: String(data.get("email") ?? "").trim(), password: String(data.get("password") ?? "") } });
      if (!result.ok) { setError(result.error ?? "Unable to sign in. Check your details or try again later."); setPending(false); return; }
      window.location.assign("/admin/overview");
    } catch { setError("Unable to sign in. Check your details or try again later."); setPending(false); }
  }
  return <><noscript><p className={styles.fieldHint}>JavaScript is required to sign in securely.</p></noscript><form onSubmit={signIn} method="post" action="/admin/login" className={styles.form}>
    <fieldset className={styles.loginFields} disabled={!interactive || pending}>
    <label className={styles.field}>Email<input className={styles.control} name="email" type="email" autoComplete="username" required maxLength={254} disabled={pending} /></label>
    <label className={styles.field}>Password<input className={styles.control} name="password" type="password" autoComplete="current-password" required maxLength={1024} disabled={pending} /></label>
    {error && <p role="alert" className={styles.error}>{error}</p>}
    <button className={styles.button} type="submit" disabled={!interactive || pending}>{pending ? "Signing in…" : "Sign in"}<ArrowRight size={16} aria-hidden="true" /></button>
    </fieldset>
  </form></>;
}
