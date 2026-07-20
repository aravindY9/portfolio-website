'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import CinematicLayer from './CinematicLayer';
import styles from './VideoIntro.module.css';

export default function VideoIntro() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!contentRef.current) return;

    const els = contentRef.current.querySelectorAll('[data-animate]');

    gsap.set(els, { y: 60, opacity: 0 });

    const tl = gsap.timeline({ delay: 0.1 });
    tl.to(els, {
      opacity: 1,
      y: 0,
      duration: 1.4,
      stagger: 0.15,
      ease: 'power4.out',
    });

    return () => { tl.kill(); };
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
      setShowHint(false);
    }
  };

  const togglePlay = () => {
    if (videoRef.current && bgVideoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        bgVideoRef.current.pause();
      } else {
        videoRef.current.play();
        bgVideoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={heroRef} className={styles.hero}>
      <div className={styles.videoBackground}>
        <video
          ref={bgVideoRef}
          src={`${basePath}/videos/hero.mp4`}
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      <div className={styles.videoForeground}>
        <video
          ref={videoRef}
          src={`${basePath}/videos/hero.mp4`}
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      <div className={styles.gradientOverlay} />

      <div className={styles.particleCanvas}>
        <CinematicLayer />
      </div>

      <div ref={contentRef} className={styles.content}>
        <div data-animate className={styles.taglineWrapper}>
          <p className={styles.tagline}>
            <span className={styles.taglineText}>Software Engineer</span>
            <span className={styles.taglineSep}>—</span>
            <span className={styles.taglineText}>AI Systems & Distributed Architectures</span>
          </p>
          <div className={styles.taglineShimmer} />
        </div>
        <h1 data-animate className={styles.name}>
          <span className={styles.firstName}>Aravind</span>
          <span className={styles.lastName}>Yalla</span>
        </h1>
        <p data-animate className={styles.role}>
          Building autonomous AI systems, multi-agent platforms, and scalable
          cloud-native applications at Amazon. 4+ years shipping production
          systems processing millions of transactions daily.
        </p>
        <div data-animate className={styles.contactLinks}>
          <a href="mailto:aravindyalla99@gmail.com" className={styles.contactPill}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            <span>Email</span>
          </a>
          <a href="https://www.linkedin.com/in/aravind-yalla/" target="_blank" rel="noopener noreferrer" className={styles.contactPill}>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            <span>LinkedIn</span>
          </a>
          <a href={`${basePath}/Aravind_Yalla_Resume.pdf`} download className={styles.contactPill}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Resume</span>
          </a>
        </div>
      </div>

      <div className={`${styles.soundHint} ${!showHint ? styles.soundHintHidden : ''}`}>
        <span className={styles.soundHintDot} />
        Tap for sound
      </div>

      <div className={styles.controls}>
        <button className={styles.controlBtn} onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <polygon points="6,4 20,12 6,20" />
            </svg>
          )}
        </button>
        <button className={styles.controlBtn} onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
          {isMuted ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>
      </div>

      <div className={styles.scrollIndicator} onClick={scrollToNext}>
        <span className={styles.scrollText}>Scroll</span>
        <span className={styles.scrollLine} />
      </div>
    </section>
  );
}
