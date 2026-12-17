# Farhat Portfolio

A professional portfolio and client website for an infrastructure project planning and project controls professional working on international projects. Built as a freelance project under Softwavix.

**Deployed at:** https://farhat-portfolio-sigma.vercel.app

## About

The site presents the client's career as a senior project planner: positioning, current role, expertise, featured infrastructure projects, international experience, leadership, sectors, tools, education and credentials, and contact options.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, credibility highlights, featured projects, contact call to action |
| `/about` | About the professional |
| `/experience` | Career experience |
| `/expertise` | Planning, controls, PMO and analytics expertise |
| `/projects` | Project listing |
| `/projects/$slug` | Individual project detail pages |
| `/contact` | Contact form and contact details |
| `/sitemap.xml` | Sitemap for search engines |

## Tech Stack

- React 19 and TypeScript
- TanStack Start (SSR) with TanStack Router file-based routing
- Tailwind CSS v4 and Radix UI / shadcn components
- Supabase for storing contact form messages
- Vite build tooling
- Deployed on Vercel

## Repository Layout

```text
src/
  routes/          File-based pages
  components/      Site, section, motion, and UI components
  data/profile.ts  Profile content and project data
  integrations/    Supabase client
  assets/          Portrait, project images, and downloadable resume
supabase/migrations/  Contact messages table
public/            Static assets
docs/              Project notes
```

## Getting Started

```bash
git clone https://github.com/Tyagi-99/Farhat_portfolio.git
cd Farhat_portfolio
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm run format`.

## Developer

Developed by [Husain Ahmed](https://github.com/Tyagi-99) (Softwavix).
