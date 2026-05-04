"use client";

import styles from "./Projects.module.css";
import ScrollReveal from "./ScrollReveal";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <p className="section-label">My Research</p>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Academic research spanning urban analytics, deep learning,
            and data-driven decision making.
          </p>
        </ScrollReveal>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={Math.min(i + 1, 3)}>
              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.category}>{project.category}</span>
                </div>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.subtitle}>{project.subtitle}</p>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.tech}>
                  {project.tech.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
                <a href={project.reportUrl} target="_blank" rel="noopener noreferrer"
                  className={styles.reportLink} id={`project-report-${project.id}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                    <path d="M14 2v6h6" />
                    <path d="M16 13H8M16 17H8M10 9H8" />
                  </svg>
                  <span>View Report</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17l9.2-9.2M17 17V7H7" />
                  </svg>
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
