# Naitik Yadav - Portfolio

Personal developer portfolio showcasing my full-stack web applications, systems programming projects, open-source contributions, education, and credentials.

<p align="left">
  <a href="https://naitikyadav.pages.dev"><img src="https://img.shields.io/badge/live-naitikyadav.pages.dev-F25C2A?style=flat-square" alt="Live site"></a>
</p>

<p align="left">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Cloudflare%20Pages-F38020?style=for-the-badge&logo=Cloudflare%20Pages&logoColor=white" alt="Cloudflare Pages">
</p>

## About

Portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, Motion, and Lenis. Includes sections for About & Technical Skills, Experience, Selected Work (SkillSphere, Doodle.io, Mini-Redis, hey), Education & Certifications, and Contact backed by Cloudflare Pages Functions.

**Live:** [naitikyadav.pages.dev](https://naitikyadav.pages.dev)

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```

## Folder Structure

```
portfolio/
├── functions/           ← Cloudflare Pages Functions (contact email API)
├── public/
│   └── CV.pdf
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── effects/     ← Animation/interactive components
│   │   ├── error/       ← Error boundaries
│   │   ├── forms/       ← Form components
│   │   ├── layout/      ← Header, Footer
│   │   ├── sections/    ← Page sections
│   │   └── ui/          ← Reusable primitives
│   ├── data/            ← Profile, experience, projects
│   ├── lib/             ← Shared constants
│   ├── style/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.js
└── README.md
```
