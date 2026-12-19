import Link from "next/link";
import styles from "./Button.module.css";

/** variant : "primary" (pastille bleue) | "ghost" (contour bleu) | "dark" (pastille noire) */
export default function Button({ href, variant = "primary", children, ...rest }) {
  const className = `${styles.btn} ${styles[variant]}`;
  const external = /^(#|https?:|tel:|mailto:)/.test(href);
  if (external) {
    return (
      <a href={href} className={className} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}
