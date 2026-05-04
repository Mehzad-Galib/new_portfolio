"use client";

import styles from "./Skills.module.css";
import ScrollReveal from "./ScrollReveal";
import { skillCategories } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <p className="section-label">What I Work With</p>
          <h2 className="section-title">Skills & Tools</h2>
          <p className="section-subtitle">
            Technologies and tools I use across data science, machine learning,
            and web development.
          </p>
        </ScrollReveal>

        <div className={styles.grid}>
          {skillCategories.map((category, i) => (
            <ScrollReveal key={category.title} delay={Math.min(i + 1, 5)}>
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardIcon}>{category.icon}</span>
                  <h3 className={styles.cardTitle}>{category.title}</h3>
                </div>
                <div className={styles.skills}>
                  {category.skills.map((skill) => (
                    <span key={skill} className={styles.skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
