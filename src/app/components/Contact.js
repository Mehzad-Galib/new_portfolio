"use client";

import { useState } from "react";
import styles from "./Contact.module.css";
import ScrollReveal from "./ScrollReveal";
import { personalInfo, socialLinks } from "../data/portfolio";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.124.551 4.195 1.6 6.02L.21 23.63l5.72-1.5c1.786.953 3.791 1.456 5.86 1.456h.001c6.646 0 12.031-5.385 12.031-12.031S18.677 0 12.031 0zm0 21.602h-.001c-1.796 0-3.558-.482-5.1-1.396l-.365-.216-3.793.994.993-3.79-.237-.378a10.01 10.01 0 0 1-1.528-5.334c0-5.541 4.509-10.05 10.051-10.05s10.05 4.509 10.05 10.05-4.509 10.05-10.05 10.05zm5.512-7.535c-.302-.151-1.789-.882-2.065-.983-.275-.101-.476-.151-.676.151-.201.302-.779.983-.954 1.184-.176.201-.352.226-.653.076-1.525-.765-2.617-1.398-3.64-2.684-.263-.33-.03-.508.121-.659.136-.136.302-.352.452-.528.151-.176.201-.302.302-.503.101-.201.05-.377-.025-.528-.075-.151-.676-1.631-.926-2.235-.245-.588-.492-.508-.676-.517-.176-.009-.376-.009-.577-.009s-.527.075-.803.377c-.276.302-1.053 1.031-1.053 2.515s1.078 2.917 1.229 3.118c.151.201 2.127 3.245 5.152 4.552.72.31 1.282.495 1.721.634.723.23 1.382.197 1.902.12.58-.086 1.789-.73 2.04-1.434.251-.704.251-1.308.176-1.434-.076-.126-.276-.201-.577-.352z"/>
    </svg>
  );
}

const iconMap = { github: GitHubIcon, linkedin: LinkedInIcon, whatsapp: WhatsAppIcon };

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "b207a139-bec2-4aa0-a434-d9fe4a1b620a",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact from ${formData.name}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setErrorMsg(result.message || "Something went wrong. Please try again.");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Contact Me</h2>
        </ScrollReveal>

        <div className={styles.grid}>
          <ScrollReveal delay={1}>
            <form className={styles.form} onSubmit={handleSubmit} id="contact-form">
              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.label}>Name</label>
                  <input id="contact-name" name="name" type="text" required
                    className={styles.input} placeholder="Your name" value={formData.name} onChange={handleChange} />
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>Email</label>
                  <input id="contact-email" name="email" type="email" required
                    className={styles.input} placeholder="your@email.com" value={formData.email} onChange={handleChange} />
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.label}>Message</label>
                <textarea id="contact-message" name="message" required rows={5}
                  className={styles.textarea} placeholder="Your message..." value={formData.message} onChange={handleChange} />
              </div>
              <button
                type="submit"
                className={`${styles.submitBtn} ${status === "success" ? styles.submitBtnSuccess : ""} ${status === "error" ? styles.submitBtnError : ""}`}
                id="contact-submit"
                disabled={status === "sending"}
              >
                {status === "sending" && (
                  <>
                    Sending...
                    <span className={styles.spinner} />
                  </>
                )}
                {status === "success" && (
                  <>
                    Message Sent!
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </>
                )}
                {status === "error" && (
                  <>
                    Try Again
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </>
                )}
                {status === "idle" && (
                  <>
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </>
                )}
              </button>
              {status === "success" && (
                <p className={styles.statusMsg} data-status="success">
                  ✓ Thank you! Your message has been sent successfully.
                </p>
              )}
              {status === "error" && (
                <p className={styles.statusMsg} data-status="error">
                  ✕ {errorMsg}
                </p>
              )}
            </form>
          </ScrollReveal>

          <ScrollReveal delay={2}>
            <div className={styles.info}>
              <a href={`mailto:${personalInfo.email}`} className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <span>{personalInfo.email}</span>
              </a>

              {socialLinks.filter(l => l.icon !== "email").map((link) => {
                const Icon = iconMap[link.icon];
                return (
                  <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className={styles.infoItem}>
                    <div className={styles.infoIcon}>
                      {Icon ? <Icon /> : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"/>
                          <line x1="12" y1="8" x2="12" y2="12"/>
                          <line x1="12" y1="16" x2="12.01" y2="16"/>
                        </svg>
                      )}
                    </div>
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
