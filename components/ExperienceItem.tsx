import styles from "./ExperienceItem.module.css";
import { ExperienceItem as ExperienceItemType } from "@/lib/experience";

export default function ExperienceItem({
  item,
}: {
  item: ExperienceItemType;
}) {
  return (
    <div className={styles.item}>
      <div className={styles.top}>
        <h3 className={styles.role}>{item.role}</h3>
        <span className={styles.period}>{item.period}</span>
      </div>
      <p className={styles.place}>{item.place}</p>
      <p className={styles.desc}>{item.description}</p>
    </div>
  );
}
