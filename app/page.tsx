import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import SkillGroupCard from "@/components/SkillGroupCard";
import ProjectCard from "@/components/ProjectCard";
import ExperienceItem from "@/components/ExperienceItem";
import CertificateCard from "@/components/CertificateCard";
import { skillGroups } from "@/lib/skills";
import { getAllProjects } from "@/lib/projects";
import { experiences } from "@/lib/experience";
import { certificates } from "@/lib/certificates";

export default function HomePage() {
  const previewProjects = getAllProjects().slice(0, 3);

  return (
    <>
      {/* ================= 01 — HOME ================= */}
      <section className={`${styles.section} ${styles.hero}`} id="home">
        <div className={styles.heroGrid}>
          <div className={styles.heroCard}>
            <span className="eyebrow">01 — Home</span>
            <h1>
              Vionny Gloria <span className={styles.accent}>Maha Dewi</span>
            </h1>
            <p>
              Student · Web Development · Networking · Internet of Things —
              siswa kelas XIII SIJA A di SMK Negeri 1 Cimahi yang suka
              ngoprek dari kode web sampai konfigurasi jaringan dan project IoT.
            </p>
            <div className={styles.heroActions}>
              <Link href="/projects" className="btn">
                Lihat Projects
              </Link>
              <Link href="#contact" className="btn ghost">
                Hubungi Aku
              </Link>
            </div>
            <div className={styles.heroTags}>
              <span className={styles.heroTag}>Web Development</span>
              <span className={styles.heroTag}>Networking</span>
              <span className={styles.heroTag}>IoT</span>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.panel}>
              <div className={styles.panelGrid} />
              {/* GANTI FOTO: ganti div panelInitials dengan <Image src="/foto-kamu.jpg" alt="Foto Vionny" fill style={{objectFit:"cover"}} /> */}
              <div className={styles.panelInitials}>VG</div>
            </div>
          </div>
        </div>
        <div className={styles.scrollCue}>↓ scroll untuk lihat selengkapnya</div>
      </section>

      {/* ================= 02 — ABOUT ME ================= */}
      <section className={styles.section} id="about">
        <span className="eyebrow">02 — About Me</span>
        <h2 className={styles.sectionTitle}>Tentang Aku</h2>
        <div className={styles.aboutWrap}>
          <figure className={styles.photoCard}>
            {/* GANTI FOTO src di bawah ini */}
            <Image
              src="/io.png"
              alt="Foto Vionny Gloria Maha Dewi"
              width={320}
              height={400}
              style={{ objectFit: "cover" }}
            />
            <figcaption>Vionny Gloria Maha Dewi</figcaption>
          </figure>

          <div className={styles.aboutBio}>
            <p>
              Aku <strong>Vionny Gloria Maha Dewi</strong>, siswa kelas XIII
              SIJA A di <strong>SMK Negeri 1 Cimahi</strong>, jurusan Sistem
              Informasi, Jaringan, dan Aplikasi (SIJA). Aku tertarik di
              bidang pengembangan web, jaringan komputer, server, dan
              Internet of Things (IoT).
            </p>
            <p>
              Selama sekolah, aku sudah mengerjakan berbagai project praktik
              yang berkaitan dengan pemrograman dan jaringan — dari
              membangun aplikasi CRUD dengan database, konfigurasi server dan
              DNS, sampai project IoT seperti sistem monitoring aquarium yang
              memantau suhu dan ketinggian air secara real-time.
            </p>
            <p>
              Aku juga pernah mengembangkan <strong>NMS GeoTrack</strong>,
              project monitoring perangkat jaringan berbasis web. Selain itu,
              aku saat ini sedang menjalani PKL di Jaringan dan Web,
              tempat aku belajar menerapkan kemampuan sekolah ke lingkungan
              kerja nyata.
            </p>
            <div className={styles.infoNotes}>
              <div className={styles.note}>
                <span>Nama</span>
                <strong>Vionny Gloria Maha Dewi</strong>
              </div>
              <div className={styles.note}>
                <span>Sekolah</span>
                <strong>SMK Negeri 1 Cimahi</strong>
              </div>
              <div className={styles.note}>
                <span>Jurusan</span>
                <strong>SIJA — Kelas XIII</strong>
              </div>
              <div className={styles.note}>
                <span>Fokus</span>
                <strong>Web · Network · IoT</strong>
              </div>
              <div className={styles.note}>
                <span>Email</span>
                <strong>gvionny@gmail.com</strong>
              </div>
              <div className={styles.note}>
                <span>Status</span>
                <strong>PKL — Jaringan &amp; Web</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 03 — SKILLS ================= */}
      <section className={styles.section} id="skills">
        <span className="eyebrow">03 — Skills</span>
        <h2 className={styles.sectionTitle}>Skills &amp; Tools</h2>
        <p className={styles.sectionSub}>
          Web Development · Networking · Server · Internet of Things.
        </p>
        <div className={styles.skillsGrid}>
          {skillGroups.map((group) => (
            <SkillGroupCard key={group.category} group={group} />
          ))}
        </div>
      </section>

      {/* ================= 04 — PROJECTS preview ================= */}
      <section className={styles.section} id="projects">
        <span className="eyebrow">04 — Projects</span>
        <h2 className={styles.sectionTitle}>Project Terbaru</h2>
        <p className={styles.sectionSub}>
          Beberapa project praktik dan PKL — klik untuk lihat detail lengkapnya.
        </p>
        <div className={styles.projectsGrid}>
          {previewProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className={styles.viewAllRow}>
          <Link href="/projects" className="btn">
            Lihat Semua Project →
          </Link>
        </div>
      </section>

      {/* ================= 05 — EXPERIENCE ================= */}
      <section className={styles.section} id="experience">
        <span className="eyebrow">05 — Experience</span>
        <h2 className={styles.sectionTitle}>Pengalaman</h2>
        <p className={styles.sectionSub}>
          Pengalaman PKL dan project praktik selama di jurusan SIJA.
        </p>
        <div className={styles.expList}>
          {experiences.map((item) => (
            <ExperienceItem key={item.role} item={item} />
          ))}
        </div>
      </section>

      {/* ================= 06 — CERTIFICATES & ACHIEVEMENTS ================= */}
      <section className={styles.section} id="certificates">
        <span className="eyebrow">06 — Certificates &amp; Achievements</span>
        <h2 className={styles.sectionTitle}>Sertifikat &amp; Penghargaan</h2>
        <div className={styles.certGrid}>
          {certificates.map((cert) => (
            <CertificateCard key={cert.title} cert={cert} />
          ))}
        </div>
      </section>

      {/* ================= 07 — CONTACT ================= */}
      <section className={styles.section} id="contact">
        <span className="eyebrow">07 — Contact</span>
        <div className={styles.contactBox} style={{ marginTop: 24 }}>
          <h2>Tertarik kolaborasi atau punya pertanyaan?</h2>
          <p>
            Terbuka untuk diskusi project, magang, atau sekadar ngobrol soal
            web, jaringan, dan IoT.
          </p>
          <div className={styles.contactActions}>
            <a href="gvionny@gmail.com" className="btn">
              Email
            </a>
            <a href="https://github.com/gvionny-bot" target="_blank" rel="noopener noreferrer" className="btn">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/vionny-gloria-maha-dewi-150922409?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="btn">
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
