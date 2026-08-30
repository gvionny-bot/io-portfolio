"use client";

import styles from "./ThemeSwitcher.module.css";
import { useTheme } from "./ThemeProvider";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={
        theme === "light" ? "Ganti ke mode gelap" : "Ganti ke mode terang"
      }
      title={theme === "light" ? "Mode gelap" : "Mode terang"}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}
