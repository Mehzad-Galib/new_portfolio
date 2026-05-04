"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./Hero.module.css";
import { personalInfo, socialLinks } from "../data/portfolio";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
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

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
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

const iconMap = { github: GitHubIcon, linkedin: LinkedInIcon, email: EmailIcon, whatsapp: WhatsAppIcon };

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = personalInfo.roles[roleIndex];
    let timeout;
    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => setDisplayText(currentRole.slice(0, displayText.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2200);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 40);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.content}`}>
        <div className={styles.photoSide}>
          <div className={styles.photoContainer}>
            <div className={styles.photoBg} />
            <Image
              src="/profile.jpg"
              alt="Mehzad Galib"
              width={320}
              height={320}
              className={styles.photo}
              priority
            />
          </div>
        </div>

        <div className={styles.textSide}>
          <p className={styles.greeting}>Hello, I'm</p>
          <h1 className={styles.name}>{personalInfo.name}</h1>
          <div className={styles.roleWrapper}>
            <span className={styles.role}>{displayText}</span>
            <span className={styles.cursor}>|</span>
          </div>
          <p className={styles.bio}>{personalInfo.bio}</p>

          <div className={styles.buttons}>
            <a href="#contact" className={styles.btnPrimary} onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}>
              Contact Me
            </a>
            <a href="#projects" className={styles.btnSecondary} onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}>
              View Projects
            </a>
            <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer" className={styles.btnSecondary}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: 6}}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              CV
            </a>
          </div>

          <div className={styles.socials}>
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a key={link.name} href={link.url} target={link.icon !== "email" ? "_blank" : undefined}
                  rel="noopener noreferrer" className={styles.socialLink} aria-label={link.name}>
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
