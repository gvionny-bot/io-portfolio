import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.social}>
        {/* GANTI LINK di sini sesuai akun kamu */}
        <a href="gvionny@gmail.com" aria-label="Email">
          ✉️
        </a>
        <a href="https://github.com/gvionny-bot" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          🐙
        </a>
        <a href="https://www.linkedin.com/in/vionny-gloria-maha-dewi-150922409?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          💼
        </a>
        <a href="https://www.instagram.com/riariaio?igsi=MXdnbHgzOXRidmJl" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          📸
        </a>
      </div>
      <span className="mono">© {year} Vionny Gloria Maha Dewi</span> — SMKN 1 Cimahi, SIJA
    </footer>
  );
}
