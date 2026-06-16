# QA Portfolio — Build & Deploy Prompts

All prompts used to create and deploy this React portfolio website to Vercel.

---

## Prompt 1 — Initial Build Request

```
@Chapter_04_QA_Portfolio/Myinformation.md

This is my information. Build me a QA portfolio website to showcase my skills —
I'll share it with HRs and on LinkedIn for brand building; my main goal is to
get a job. Highlight my projects and my GitHub repositories. Build it in React,
and we'll push to Vercel. Also create a "brand camp" section showing my GitHub
contribution calendar and daily-coding activity.
```

**What was built:**
- Vite + React + TypeScript scaffold (`npm create vite@latest qa-portfolio -- --template react-ts`)
- Tailwind CSS v3 installed (`npm install -D tailwindcss postcss autoprefixer`)
- `react-github-calendar` for GitHub contribution calendar
- Sections: Hero, About, AI Expertise, Automation Projects, AI Agents, AI Tools, Brand Camp, Contact
- `vercel.json` with SPA rewrite rule
- Dark theme (later changed to light)

---

## Prompt 2 — Deploy to Vercel

```
Vercel token is in .env file use it and deploy in vercel
```

**Deploy command used:**
```bash
npx vercel --token <VERCEL_TOKEN> --prod --yes --scope puneeth-bs-projects4
```

**Result:** https://qa-portfolio-lilac.vercel.app

---

## Prompt 3 — Name + Light Theme

```
My name is Puneeth B S & create the light weight colour profile
```

**Changes:**
- Name: Pramod Dutta → **Puneeth B S**
- GitHub: PramodDutta → `Puneeth456`
- Theme: dark (`#0a0a1a` bg) → light (white bg, `sky-600` accent, `violet-600` secondary)
- Redeployed to Vercel

---

## Prompt 4 — Remove other person's details

```
Only publish the details regarding Puneeth B S
```

**Removed:**
- All PramodDutta GitHub/LinkedIn links
- scrolltest.com, scrolltest.medium.com references
- TheTestingAcademy YouTube references
- thetestingacademy Instagram references

**Kept:** GitHub `Puneeth456`, LinkedIn, email `gowdapuneeth1991@gmail.com`

---

## Prompt 5 — Remove testingacademy references

```
also remove the reference that is towards testingacademy.com also
```

**Removed:** Last remaining `TheTestingAcademy` mention in `About.tsx` Content Creator card.

---

## Prompt 6 — Update experience, LinkedIn, remove YouTube

```
15+ Years | Automation + AI Native Testing  -- Change this to 8+ Years of Testing
LinkedIn account -- https://www.linkedin.com/in/puneeth-b-s-b5478a18b/ change to this
Remove the youtube part -
Incorporate all this changes and commit in the vercel app too
```

**Changes:**
- Badge: `15+ Years | Automation + AI Native Testing` → `8+ Years of Testing`
- LinkedIn: updated to `https://www.linkedin.com/in/puneeth-b-s-b5478a18b/`
- Removed YouTube stat card (50K+ Subscribers)
- Removed YouTube mentions from About section
- Hero stats: `8+ Years in QA`, `3+ Live AI Tools`, `5+ AI Agents Built`
- Redeployed to Vercel

---

## Prompt 7 — Fix browser tab title

```
Also in when the mouse is hover to the tab title it is showing the Pramod dutta
15+ Years Experience make this to the Puneeth B S 8+ years Experience and mention
the role as Senior Quality Analyst
```

**Changes in `index.html`:**
```html
<title>Puneeth B S | Senior Quality Analyst | 8+ Years Experience</title>
<meta name="description" content="Puneeth B S — Senior Quality Analyst with 8+ years experience..." />
<meta property="og:title" content="Puneeth B S | Senior Quality Analyst | 8+ Years Experience" />
```

**Changes in `portfolio.ts`:**
```ts
title: 'Senior Quality Analyst | 8+ Years Experience'
```

Redeployed to Vercel.

---

## Tech Stack Summary

| Layer | Tech |
|-------|------|
| Framework | React 18 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS v3 |
| GitHub calendar | react-github-calendar |
| Deployment | Vercel (CLI deploy) |
| Config | vercel.json SPA rewrite |

## Final Live URL

**https://qa-portfolio-lilac.vercel.app**
