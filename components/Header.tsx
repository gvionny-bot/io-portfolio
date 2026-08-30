"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Header.module.css";
import ThemeSwitcher from "./ThemeSwitcher";

const NAV_LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#certificates", label: "Certificates" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        <span className={styles.dot} />
        Vionny G.
      </Link>

      <nav className={`${styles.links} ${open ? styles.linksOpen : ""}`}>
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className={styles.right}>
        <ThemeSwitcher />
        <button
          type="button"
          className={styles.navToggle}
          aria-label="Buka menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
