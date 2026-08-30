import styles from "./CertificateCard.module.css";
import { Certificate } from "@/lib/certificates";

export default function CertificateCard({ cert }: { cert: Certificate }) {
  return (
    <div className={styles.card}>
      <div className={styles.badge}>🏅</div>
      <div>
        <h3 className={styles.title}>{cert.title}</h3>
        <p className={styles.subtitle}>{cert.subtitle}</p>
        <p className={styles.meta}>
          {cert.issuer} · {cert.year}
        </p>
        <p className={styles.desc}>{cert.description}</p>
      </div>
    </div>
  );
}
