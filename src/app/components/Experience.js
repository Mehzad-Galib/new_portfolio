"use client";

import styles from "./Experience.module.css";
import ScrollReveal from "./ScrollReveal";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <p className="section-label">Professional History</p>
          <h2 className="section-title">Work Experience</h2>
        </ScrollReveal>

        <div className={styles.timeline}>
          {experience.map((exp, i) => (
            <ScrollReveal key={i} delay={Math.min(i + 1, 4)}>
              <div className={styles.item}>
                <div className={styles.marker}>
                  <div className={styles.dot} />
                  {i < experience.length - 1 && <div className={styles.line} />}
                </div>
                <div className={styles.card}>
                  <span className={styles.period}>{exp.period}</span>
                  <h3 className={styles.role}>{exp.role}</h3>
                  <p className={styles.company}>{exp.company}</p>
                  <p className={styles.description}>{exp.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
