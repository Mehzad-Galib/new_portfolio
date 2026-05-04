"use client";

import styles from "./Education.module.css";
import ScrollReveal from "./ScrollReveal";
import { education } from "../data/portfolio";

const typeIcons = {
  masters: "🎓",
  bachelors: "📜",
  hsc: "📚",
  ssc: "📖",
};

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <p className="section-label">My Journey</p>
          <h2 className="section-title">Education</h2>
        </ScrollReveal>

        <div className={styles.timeline}>
          {education.map((edu, i) => (
            <ScrollReveal key={edu.degree} delay={Math.min(i + 1, 4)}>
              <div className={styles.item}>
                <div className={styles.marker}>
                  <div className={styles.dot} />
                  {i < education.length - 1 && <div className={styles.line} />}
                </div>
                <div className={styles.card}>
                  <span className={styles.period}>{edu.period}</span>
                  <h3 className={styles.degree}>{edu.degree}</h3>
                  <p className={styles.institution}>{edu.institution}</p>
                  <p className={styles.description}>{edu.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
