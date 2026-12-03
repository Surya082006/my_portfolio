# Surya Kasi Viswanadham - Developer Portfolio

React + Vite + plain CSS. No UI framework, one icon library (`lucide-react`).

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Build for production: `npm run build` (output in `dist/`), preview it with `npm run preview`.

## What to edit

Almost everything lives in **`src/data/portfolio.js`**:

| What | Where |
| --- | --- |
| Email (currently `[ADD MY EMAIL]`) | `profile.email` |
| Profile photo | put a file in `public/` and set `profile.photo` (e.g. `'profile.jpg'`) |
| Resume | replace `public/Surya_Resume.pdf` (keep the filename) |
| About text | `about.paragraphs` |
| Skills | `skillGroups` |
| Projects (add / remove / reorder) | `projects` - set `github` / `demo` URLs, empty hides the button |
| CGPA | `education.cgpa`, hide with `showCgpa: false` |
| Certifications | `certifications` - set `confirmed: true` for GitHub Copilot once completed; add `credentialId` / `url` |
| LeetCode / HackerRank | `coding.profiles` - add `url` and `handle` |

Project GitHub buttons currently point to your GitHub profile. Replace them with the real repository links.

## Contact form

- Set `profile.formEndpoint` to a [Formspree](https://formspree.io) endpoint to receive messages by email directly, or
- just set `profile.email`, and the form will open the visitor's email app with the message pre-filled.

## Project structure

```
src/
  components/   Navbar, Hero, About, Skills, Projects, Education,
                Certifications, CodingJourney, Contact, Footer,
                Reveal, SectionHeading
  data/         portfolio.js   (all content)
  hooks/        useReveal.js, useActiveSection.js
  styles/       global.css + one CSS file per section
  App.jsx
  main.jsx
public/         Surya_Resume.pdf, favicon.svg
```

## Deploy

### Vercel (easiest)
1. Push the project to a GitHub repository.
2. Go to vercel.com, **Add New Project**, import the repo.
3. Framework preset: Vite. Deploy.

### Netlify
1. Push to GitHub, then **Add new site > Import an existing project**.
2. Build command: `npm run build`, publish directory: `dist`.

### GitHub Pages
1. In `vite.config.js` set `base: '/<your-repo-name>/'`.
2. Install the helper: `npm install -D gh-pages`.
3. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Run `npm run deploy`, then in the repo go to **Settings > Pages** and choose the `gh-pages` branch.
