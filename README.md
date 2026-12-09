# AIS Website — គេហទំព័រព័ត៌មានសាលា AIS

Public information website for **សាលាអន្តរជាតិ អតិជាតបុត្ត (AIS — Atijataputta
International School)**, Phnom Penh.

This is a brochure site only: school information, study programs, class
times, and contact buttons (phone / Telegram / email). It has **no login
and no student data** — the internal School Management System lives in a
separate project (`C:\dev\School Management System`). Registration is in
person at the school office.

## Run

```bash
npm install
npm run dev    # development
npm run build  # production build
npm run start  # production server
```

## Content

All school facts (programs, books, times, contacts) live in
`src/data/school.ts`. Edit that one file to update the site. Do not add
fees or figures the school has not published — visitors are directed to
contact the school instead.

Stack: Next.js 16.5 · React 19 · TypeScript · Tailwind CSS 4 · Kantumruy
Pro font (Khmer-first, mobile-first).
