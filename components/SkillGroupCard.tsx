import styles from "./SkillGroupCard.module.css";
import { SkillGroup } from "@/lib/skills";

export default function SkillGroupCard({ group }: { group: SkillGroup }) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div className={styles.icon}>{group.icon}</div>
        <h3>{group.category}</h3>
      </div>
      <div className={styles.chips}>
        {group.items.map((item) => (
          <span key={item} className={styles.chip}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
