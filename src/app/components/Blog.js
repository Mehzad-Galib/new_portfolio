"use client";

import styles from "./Blog.module.css";
import ScrollReveal from "./ScrollReveal";
import { blogs } from "../data/portfolio";

export default function Blog() {
  return (
    <section id="blog" className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <p className="section-label">My Thoughts</p>
          <h2 className="section-title">Blog</h2>
          <p className="section-subtitle">
            Writings on programming, data science, and web development.
          </p>
        </ScrollReveal>

        <div className={styles.grid}>
          {blogs.map((post, i) => (
            <ScrollReveal key={post.id} delay={Math.min(i + 1, 5)}>
              <a href={post.url} target="_blank" rel="noopener noreferrer" className={styles.card}>
                <div className={styles.date}>{post.date}</div>
                <h3 className={styles.title}>{post.title}</h3>
                <p className={styles.summary}>{post.summary}</p>
                <div className={styles.tags}>
                  {post.tags.map(tag => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
