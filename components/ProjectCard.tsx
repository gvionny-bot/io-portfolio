import Image from "next/image";
import Link from "next/link";
import styles from "./ProjectCard.module.css";
import { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className={styles.card}>
      <div className={styles.thumb}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 700px) 100vw, 33vw"
        />
      </div>
      <div className={styles.body}>
        <span className={styles.tag}>{project.tag}</span>
        <h3>{project.title}</h3>
        <p>{project.description.slice(0, 78)}...</p>
        <div className={styles.stack}>
          {project.stack.slice(0, 3).map((tech) => (
            <span key={tech} className={styles.stackChip}>
              {tech}
            </span>
          ))}
        </div>
        <div className={styles.meta}>view_details() →</div>
      </div>
    </Link>
  );
}
