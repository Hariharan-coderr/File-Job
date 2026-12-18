# FindJob

A free career website. Upload your resume, see real job openings ranked by how well your skills fit, read a hexagon chart of
your strengths and gaps, and build a resume with 18 templates. Student project: plain HTML, CSS and JavaScript, no backend.

## IMPORTANT: how to put it on GitHub so it looks right
The site is made of three parts that must stay together: `index.html`, the `css/` folder and the `js/` folder.
- **Do not upload the .zip file.** GitHub stores a zip as one file and never opens it. Unzip it first on your computer.
- Upload the **contents** of the unzipped `findjob-project` folder (index.html, css, js) to the **top level** of your repository.
- If only `index.html` is uploaded, the CSS and JavaScript are missing and the site looks plain and broken.
- Easiest fix: use the single file `FindJob-single-file/index.html` (everything inside one file). Upload only that file and it works.
- Open the site with the **GitHub Pages link** (https://YOURNAME.github.io/REPO/), not the github.com page, which only shows code.
- Turn Pages on: repository Settings > Pages > Deploy from a branch > main > / (root) > Save. Wait one or two minutes.

## Features
- Resume upload (PDF, Word .docx, text) or paste. Read in the browser, never uploaded.
- 15 real job listings with Apply links, field filter, work-mode filter and search.
- Match score and animated hexagon of strengths and gaps for each job.
- Add any job description and it is scored against your resume.
- One-tap searches on LinkedIn, Indeed, Naukri, Google Jobs and Jooble.
- Magnifier check with thumbs OK / Not OK. Liked jobs are starred, rejected ones hidden.
- Resume builder: 18 templates, live preview, Smart write (summary + wording polish), resume strength score with tips,
  download as HTML / .txt, print or save as PDF.
- Profile page with photo, dashboard with application tracker, Privacy and Terms pages, delete-my-data button.
- Demo sign-in (Google, Facebook, GitHub, email). It is a demo only.

## Folder structure
```
findjob-project/
  index.html            all pages (switched by the #hash in the URL)
  css/style.css         styling; colours are CSS variables at the top
  js/app.js             all logic
  optional-firebase/    same site with real social login (needs a free Firebase project)
```

## Run it
Double-click `index.html`, or run `python -m http.server 8000` and open http://localhost:8000. Internet is needed for fonts and PDF/Word readers.

## How the match score works (for your viva)
1. Resume text is lower-cased and spellings are unified (ReactJS and React.js become react, MS Excel becomes excel, GitHub counts as git).
2. Each job has six key skills. A skill is present if it appears in the resume.
3. Score = skills present / 6. Hexagon strength: 1 mention 55%, 2 mentions 80%, 3 or more 100%, none = missing.
4. Jobs are sorted by score. An added job description is parsed for known skills the same way.
5. Resume strength: points for name, email, phone, link, summary, 6+ skills, 2+ experience lines, a number, education, action verbs, achievements.

## Change things
- Colours: `:root` variables at the top of `css/style.css`.
- Jobs: the `REAL` list in `js/app.js`. Templates: the `TPL` list. Skills: `DS`, `SK`, `AL`.

## Known limits
- Keyword matching is a guide, not a hiring decision. Job listings are a snapshot from 10 Dec 2026 and may have closed.
- Sign-in is a demo; data lives only in each visitor's browser. AI buttons only work inside claude.ai. Smart write works everywhere.
- Privacy and Terms are plain-language drafts, not legal advice.
