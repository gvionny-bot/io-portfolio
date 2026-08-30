import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.css";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

// Bikin halaman untuk tiap project sudah di-generate saat build (static),
// jadi lebih cepat waktu di-deploy ke Vercel.
export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className={styles.wrap}>
      <Link href="/projects" className={styles.backLink}>
        ← Kembali ke semua project
      </Link>

      <article className={styles.card}>
        <div className={styles.imageWrap}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 780px) 100vw, 780px"
            priority
          />
        </div>
        <div className={styles.body}>
          <span className={styles.tag}>{project.tag}</span>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.desc}>{project.description}</p>
          <div className={styles.stackRow}>
            {project.stack.map((tech) => (
              <span key={tech} className={styles.stackChip}>
                {tech}
              </span>
            ))}
          </div>
          <div className={styles.metaRow}>
            <div>
              <strong>{project.category}</strong>Category
            </div>
            <div>
              <strong>{project.role}</strong>Role
            </div>
            <div>
              <strong>{project.year}</strong>Tahun
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
