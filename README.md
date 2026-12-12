# Mohammed Nouman — Portfolio

Welcome to my personal portfolio website. This project presents my work,
skills, experience, certifications, and current interests through a cinematic,
Neo-Noir interface built around a red-and-black visual identity.

Visitors can explore the portfolio through:

- A cinematic Batman-inspired introduction
- A fullscreen navigation menu
- A responsive hero and personal introduction
- Project and skills showcases
- Professional experience and achievements
- Certifications and contact information

## Technology

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [GSAP](https://gsap.com/) for timeline-based motion
- [Framer Motion](https://motion.dev/) for component entrance animations
- [Lucide React](https://lucide.dev/) for interface icons

## Project Structure

```text
portfolio web/
├── public/
│   ├── assets/
│   │   ├── fonts/             # Original project font assets
│   │   └── images/           # Project, portrait, and badge images
│   ├── fonts/                # Fonts loaded by the cinematic preloader
│   └── images/               # Preloader logo asset
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout and global font setup
│   │   ├── page.tsx          # Main portfolio composition
│   │   └── globals.css       # Global theme and Tailwind styles
│   └── components/
│       ├── CinematicPreloader.tsx
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── Home.tsx
│       ├── Projects.tsx
│       ├── Skills.tsx
│       ├── Experience.tsx
│       ├── Achievements.tsx
│       ├── Certifications.tsx
│       ├── Footer.tsx
│       └── CustomCursor.tsx
├── package.json
└── next.config.ts
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Run ESLint across the project |

## Customization Notes

- Main page composition is assembled in `src/app/page.tsx`.
- The cinematic opening sequence lives in
  `src/components/CinematicPreloader.tsx`.
- The fullscreen navigation and scroll-aware header live in
  `src/components/Navbar.tsx`.
- Portfolio content is organized by section in `src/components`.
- Local fonts and media are stored in `public`.
