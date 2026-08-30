"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import ProjectCard from "@/components/ProjectCard";
import { getAllCategories, getProjectsByCategory } from "@/lib/projects";

export default function ProjectsPage() {
  const categories = getAllCategories();
  const [active, setActive] = useState("Semua");
  const projects = getProjectsByCategory(active);

  return (
    <div className={styles.wrap}>
      <Link href="/" className={styles.backLink}>
        ← Kembali ke Home
      </Link>
      <span className="eyebrow">Semua karya</span>
      <h1 className={styles.title}>Portofolio Lengkap</h1>
      <p className={styles.sub}>
        Semua project yang pernah aku kerjakan, dari tugas sekolah sampai
        eksperimen iseng-iseng.
      </p>

      <div className={styles.filterRow}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`${styles.filterBtn} ${
              active === cat ? styles.filterBtnActive : ""
            }`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
