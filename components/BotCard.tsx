import { Bot } from "../data/bots";
import styles from "./styles/BotCard.module.css";
import Link from "next/link";

interface BotCardProps {
  bot: Bot;
}

export default function BotCard({ bot }: BotCardProps) {
  return (
    <Link href={`/bots/${bot.id}`} className={`${styles.botCard} glass`}>
      <div className={styles.botIcon}>{bot.icon}</div>
      <div className={styles.botContent}>
        <span className={styles.botCategory}>{bot.category}</span>
        <h3 className={styles.botName}>{bot.name}</h3>
        <p className={styles.botDescription}>{bot.description}</p>
        <ul className={styles.botFeatures}>
          {bot.features.map((feature, index) => (
            <li key={index} className={styles.featureItem}>
              <span className={styles.featureCheck}>✓</span> {feature}
            </li>
          ))}
        </ul>
        <div className={styles.botLink}>
          Learn More
        </div>
      </div>
    </Link>
  );
}
