# Aravind Yalla — Portfolio

A cinematic, interactive portfolio built with Next.js, Three.js, GSAP, and Lenis smooth scroll.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **3D/Particles:** Three.js
- **Animations:** GSAP + ScrollTrigger
- **Smooth Scroll:** Lenis
- **Styling:** CSS Modules

## Prerequisites

- Node.js >= 18.x
- npm >= 9.x

## Setup

```bash
# 1. Clone the repository
git clone https://github.com/aravindY9/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
# Create optimized production build
npm run build

# Serve the production build locally
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with fonts and smooth scroll
│   ├── page.tsx             # Main page assembling all sections
│   ├── globals.css          # Theme variables and resets
│   └── fonts/               # Geist font files
├── components/
│   ├── VideoIntro.tsx       # Hero section with video + particles
│   ├── CinematicLayer.tsx   # Three.js bokeh particle overlay
│   ├── SmoothScroll.tsx     # Lenis + ScrollTrigger integration
│   ├── ScrollProgress.tsx   # Top scroll progress bar
│   ├── ScrollRevealWrapper.tsx  # 3D scroll entry effects
│   ├── SectionTransition.tsx    # Animated dividers between sections
│   ├── AboutSection.tsx     # Professional summary + metrics
│   ├── SkillsSection.tsx    # Skills with orbital animation
│   ├── ExperienceSection.tsx # Work timeline
│   ├── ProjectsSection.tsx  # Academic project cards
│   ├── EducationSection.tsx # Education with SVG path animation
│   └── ContactSection.tsx   # Contact links + footer
public/
├── videos/hero.mp4          # Hero background video
└── Aravind_Yalla_Resume.pdf # Downloadable resume
```

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Static Export

```bash
# Add to next.config.mjs: output: 'export'
npm run build
# Deploy the 'out' folder to any static host
```

## Customization

- **Name/Bio:** Edit `src/components/VideoIntro.tsx`
- **Experience:** Edit `src/components/ExperienceSection.tsx`
- **Projects:** Edit `src/components/ProjectsSection.tsx`
- **Skills:** Edit `src/components/SkillsSection.tsx`
- **Video:** Replace `public/videos/hero.mp4`
- **Resume:** Replace `public/Aravind_Yalla_Resume.pdf`

## License

MIT
