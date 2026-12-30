# Alan S — Cybersecurity Portfolio

A modern, dark-themed personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion** showcasing Alan S's cybersecurity learning journey, tools, projects, and contact links.

## Features

- **Responsive sticky navbar** with active-section scroll tracking and scroll progress indicator
- **Animated hero** featuring rotating focus lines and a radar-inspired profile frame (supports dropping in your own photo)
- **Interactive terminal** (`whoami`, `skills`, `projects`, `journey`, `contact`, `help`, `clear`) inside the About section
- **Filterable skills matrix** across `All`, `Security Tools`, `Foundations`, and `Development`
- **Projects with Field Notes modal** for deeper context, key focus areas, and links
- **Learning journey timeline** covering education, internship experience, and upcoming milestones
- **Contact section** with one-click email copy and a `mailto:` enquiry form (no backend storage)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization

- Update personal details, links, skills, projects, and timeline in `src/data/portfolio.js`.
- Add your resume PDF as `public/Alan-S-Resume.pdf` to enable the **Download Resume** button.
- Optionally add `public/profile.jpg` and set `profileImage: '/profile.jpg'` in `src/data/portfolio.js`.
