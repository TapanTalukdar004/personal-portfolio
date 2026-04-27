# Cinematic "Wizard-Agent" Portfolio

A high-end, immersive, and agentic portfolio built for **Tapan Talukdar**, an AI Engineer and Explorer specializing in autonomous systems and industrial AI workflows.

## 🚀 Overview

This portfolio is designed to feel like a high-performance system interface. It features:
- **Cinematic Canvas Loader**: A 192-frame frame-by-frame animation sequence that transitions smoothly into the hero section.
- **Dynamic Scroll Animations**: GSAP-driven scroll-trigger animations that synchronize high-resolution frame sequences with user interaction.
- **Agentic Aesthetic**: A "void-black" theme with gold and red accents, glassmorphism, and film grain overlays.
- **Responsive Navigation**: A custom-built, smooth-scrolling navbar with integrated CV access.

## 🛠️ Technology Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/), [GSAP](https://greensock.com/gsap/) (ScrollTrigger)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Typography**: Cinzel (Serif), Inter (Sans), Great Vibes (Calligraphic)
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📁 Project Structure

```text
├── app/                  # Next.js App Router (Layouts & Pages)
│   ├── globals.css       # Core design system & theme tokens
│   └── page.tsx          # Main entry point & section orchestrator
├── components/           # Reusable UI Components
│   ├── sections/         # Main content sections (Bio, Projects, Journey, etc.)
│   ├── CinematicHero.tsx # Main frame-based hero & loader logic
│   └── Navbar.tsx        # Branded navigation & CV integration
├── public/               # Static Assets
│   ├── assets/           # Project images, portraits, and CV
│   ├── intro-screen/     # 192 frames for the loading sequence
│   └── new-scrolling/    # 181 frames for the interactive scroll sequence
├── lib/                  # Shared utility functions (Canvas drawing, image preloading)
└── tailwind.config.ts    # Custom design tokens (Colors, Spacing)
```

## 🏗️ Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🌐 Deployment

The project is optimized for deployment on **Vercel**. Simply connect your GitHub repository to Vercel, and it will automatically handle the build and hosting.

---
Built with 🧙‍♂️ by **Antigravity** for **Tapan Talukdar**.
