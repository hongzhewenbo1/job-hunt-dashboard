# Job Hunt Dashboard

A small web app I built to organise my own job search in Germany: a curated job list, target companies, recruiting channels, an application tracker and a cover-letter generator (German / English).

![Job list](docs/jobs.png)

## Features

| Page | What it does |
|---|---|
| Overview | Search goals, constraints and profile at a glance |
| Jobs | Curated full-time roles, filterable by track (AI, security, software, product, HR, …) and rated by fit |
| Cover letter | Generates a German or English cover letter and a short recruiter pitch from the job's role, company and track |
| Companies | Target companies by city and sector |
| Tracker | Kanban-style application tracker, stored in the browser (`localStorage`) – no backend, no data leaves the machine |
| Channels / Playbook | Job boards, recruiting channels and a weekly search routine |

<p>
  <img src="docs/home.png" width="49%" alt="Overview page">
  <img src="docs/letter.png" width="49%" alt="Cover letter generator">
</p>

The interface is in Chinese (my native language); the generated cover letters are in German or English.

## Tech

React 19 · TypeScript · Vite · React Router · oxlint. Fully client-side; application data stays in the browser.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

Profile data lives in `src/data/profile.ts`, job and company lists in `src/data/`. Replace them with your own to reuse the app.

## Status

`npm run build` and `npm run lint` pass (checked December 2026).

## Background

Built in 2026 with the help of AI coding tools; I defined the workflow, the data model and the features and use the app for my own applications.
