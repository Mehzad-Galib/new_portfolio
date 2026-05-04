"use client";

import styles from "./About.module.css";
import ScrollReveal from "./ScrollReveal";
import { personalInfo } from "../data/portfolio";

const infoCards = [
  { icon: "📍", title: "Location", value: "Dhaka, Bangladesh", sub: "Originally from Rajshahi" },
  { icon: "🎓", title: "Education", value: "MSc in CSE (Data Science)", sub: "BUET | 2024 — Present" },
  { icon: "🔬", title: "Research Focus", value: "Deep Learning & Data Mining", sub: "Urban Analytics & NLP" },
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <p className="section-label">Get To Know</p>
          <h2 className="section-title">About Me</h2>
        </ScrollReveal>

        <div className={styles.infoGrid}>
          {infoCards.map((card, i) => (
            <ScrollReveal key={card.title} delay={i + 1}>
              <div className={styles.infoCard}>
                <span className={styles.cardIcon}>{card.icon}</span>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardValue}>{card.value}</p>
                <p className={styles.cardSub}>{card.sub}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={2}>
          <div className={styles.bioSection}>
            <p className={styles.bio}>{personalInfo.bio}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
