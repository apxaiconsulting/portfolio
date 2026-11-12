# Joaquin Pimentel — portfolio

A static site. No build step, no framework, no dependencies. Five files.

```
index.html   page skeleton (rarely needs touching)
styles.css   all styling; colours live in :root at the top
app.js       renders the page from data.js
data.js      ← ALL CONTENT LIVES HERE
resume.pdf   the file behind the "Résumé (PDF)" button
icon.svg     browser tab icon
```

---

## Updating the site

**Everything you'd normally want to change is in `data.js`.** Open it in any text
editor, change the text between the quotes, save, refresh the browser. That's it.

### Add a new project

Copy an existing block inside `projects: [ ... ]` and edit it:

```js
{
  title:   "Name of the thing",
  org:     "US real estate investment company",  // who it was for — see below
  group:   "Business systems",                   // which filter chip it sits under
  status:  "Live",       // "Shipped" | "Live" | "Live demo" | "In development" | ""
  summary: "One line a recruiter can skim.",
  problem: "The business problem it solves.",
  solution:"What you actually built.",
  tools:   ["Claude Code", "SQLite"],
  link:    "https://…",                          // live URL, or "" to hide the link
},
```

Projects appear in the order they're listed. Put the strongest ones first — most
people only read the top four. Cards with a `link` get a "View live" button, which
is the most persuasive thing on the page, so those belong near the top.

**Company names are deliberately left off the project cards.** Each card says what
kind of business it was built for instead ("US real estate investment company",
"Hospitality business (Philippines)"). If you ever want a real name shown on a
card, just put it in `org`. The Experience section further down *does* use real
company names, since that's the part recruiters need — change those in
`experience` if you'd rather it didn't.

The filter chips above the projects are generated from the `group` field (falling
back to `org` if a project has no `group`), so a new group name creates a new chip
on its own.

### Other common edits

| What | Where in `data.js` |
|---|---|
| Name, title, tagline, contact details | `profile` |
| The "Currently" card next to your name | `profile.glance` |
| The three About paragraphs | `about` |
| The three "how I work" cards | `approach` |
| Skill groups and items | `skills` |
| Jobs and bullet points | `experience` |
| Contact heading and blurb | `contact` |

Set `profile.resume: ""` to hide the résumé button. To update the résumé itself,
just replace `resume.pdf` with a new file of the same name.

### Change the colours

Top of `styles.css`, in `:root`. The burgundy is `--accent` (plus `--accent-light`,
`--accent-ink`, `--accent-wash`, `--accent-line`, which are tints of it).

---

## Running it locally

From this folder:

```bash
python3 -m http.server 4181
```

Then open http://localhost:4181. (Opening `index.html` directly by double-clicking
also works.)

---

## Publishing

### Recommended: GitHub Pages + a custom domain

You already publish this way, so it's the least new machinery. Free hosting, free
HTTPS, and updating the site is a `git push`.

1. **Create a public repo** — e.g. `apxaiconsulting/portfolio`.
2. **Push these files** to the repo root:
   ```bash
   git init && git add . && git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/apxaiconsulting/portfolio.git
   git push -u origin main
   ```
3. **Turn on Pages** — repo Settings → Pages → Source: "Deploy from a branch",
   Branch: `main`, folder: `/ (root)`. It goes live at
   `https://apxaiconsulting.github.io/portfolio/` in about a minute.
4. **Buy a domain** — Cloudflare Registrar sells `.com` at cost (around $11/yr) with
   no renewal markup. Namecheap and Porkbun are fine too. Something like
   `joaquinpimentel.com` is the right call: a recruiter should be able to guess it.
5. **Point the domain at GitHub** — in your DNS provider add:
   - four `A` records for the apex (`@`) → `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
   - one `CNAME` for `www` → `apxaiconsulting.github.io`
6. **Tell GitHub about it** — Settings → Pages → Custom domain → `joaquinpimentel.com`
   → Save, then tick **Enforce HTTPS** once the certificate is issued (can take up
   to an hour). GitHub writes a `CNAME` file into the repo; leave it there.
7. **Update the canonical URL** — in `index.html`, change the
   `<link rel="canonical">` and `og:url` to your real domain.

After that, every update is: edit `data.js` → `git commit` → `git push`. Live in
under a minute.

### Alternative: Cloudflare Pages

If you buy the domain at Cloudflare anyway, Cloudflare Pages connects to the same
GitHub repo and attaching the domain is two clicks instead of six DNS records.
Same cost (free), same result. Pick this if DNS records sound like a hassle.

### Alternative: Vercel

Works identically for a static site and you've used it before. Fine choice; it's
just more product than a five-file site needs.

---

## Notes

- The site is intentionally dark-only — there's no light theme to maintain.
- Animations are disabled automatically for anyone with "reduce motion" turned on.
- No analytics, no cookies, no third-party scripts except the Google Fonts
  stylesheet. If you'd rather have zero third-party requests, delete the two
  `fonts.googleapis.com` links in `index.html`; the site falls back to the system
  font and still looks fine.
