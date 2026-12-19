import Link from "next/link";
import { site } from "@/site.config";
import Nav from "@/components/Nav";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          {site.shortName}
        </Link>
        <Nav items={site.nav} />
      </div>
    </header>
  );
}
