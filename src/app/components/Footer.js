import styles from "./Footer.module.css";
import { personalInfo } from "../data/portfolio";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <nav className={styles.links}>
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className={styles.link}>{link.label}</a>
            ))}
          </nav>
        </div>
        <div className={styles.divider} />
        <p className={styles.copyright}>
          Copyright © {year} <strong>{personalInfo.name}</strong>. All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
