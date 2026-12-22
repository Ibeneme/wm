# RIWAMA Portal

Waste management portal designed for the Rivers State Waste Management Agency.

**Live site:** [btriwama.vercel.app](https://btriwama.vercel.app)

## What's inside

- Public landing page
- Dashboard for collections, contractors, incidents, reports and staff

## Tech stack

React 19, TypeScript, Vite, Redux Toolkit, Recharts, Framer Motion.

## Run it locally

You need Node.js 22.12 or later.

```bash
npm install
npm run dev
```

Open [localhost:5173](http://localhost:5173).

The dashboard keeps its data in the browser's memory, so changes are lost when you reload. There is no server yet.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check code style |

## Project structure

```text
src/landing_page/   Public site
src/admin/          Dashboard
src/contexts/       Dashboard data
```
