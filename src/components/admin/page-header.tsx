import styles from "@/styles/admin.module.css";

export function AdminPageHeader({ title, description, children }: { title: string; description: string; children?: React.ReactNode }) {
  return <div className={styles.pageHeader}><div><h1 className={styles.pageTitle}>{title}</h1><p className={styles.pageDescription}>{description}</p></div>{children && <div className={styles.pageActions}>{children}</div>}</div>;
}
