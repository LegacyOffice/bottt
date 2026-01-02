import Link from "next/link";
import styles from "./styles/Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={`${styles.navbar} glass`}>
      <div className={styles.navContainer}>
        <Link href="/" className={styles.navLogo}>
          <span className="text-gradient">Makylegacy</span>
          <span className={styles.logoSub}>Bots</span>
        </Link>
        <ul className={styles.navLinks}>
          <li><Link href="/" className={styles.navLink}>Home</Link></li>
          <li><Link href="/about" className={styles.navLink}>About</Link></li>
          <li><Link href="/pricing" className={styles.navLink}>Pricing</Link></li>
          <li>
            <a
              href="https://makylegacy.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.navLink} ${styles.highlight}`}
            >
              Visit Website
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
