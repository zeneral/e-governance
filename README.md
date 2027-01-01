# Nagarik Sewa — e-Governance Demo

A responsive, bilingual (English/Nepali) concept for a citizen-facing public services portal. It is an independent showcase inspired by common government service portal patterns; it is **not** an official Government of Nepal website and is not affiliated with any government agency.

## Pages

- `index.html` — home page and featured services
- `services.html` — searchable, filterable service directory
- `service.html?id=national-id` — guide for one service (change the id to `passport`, `birth`, `business`, `allowance`, or `land`)
- `track.html` — application status demo
- `notices.html` — sample citizen notices

## Run locally

Open `index.html` in a modern browser. No build step, package installation, backend, or account is required. For a local web server, run `python3 -m http.server 8000` from this directory and visit `http://localhost:8000`.

## Demo features

- Navigate between separate home, service directory, service guide, tracking, and notices pages.
- Search service cards and filter them by category.
- Switch the visible interface between English and Nepali.
- Open a service guide with illustrative preparation steps.
- Enter any reference number in the tracker to see a clearly labeled sample status.
- Read sample notices; all information is fictional and should not be used as official guidance.
- Responsive layouts and keyboard-accessible controls, including `/` to focus service search.

## Screenshots for a project report

Suggested captures:

1. **Home:** desktop viewport showing the disclaimer, hero, clickable navigation, and service highlights.
2. **Services:** service directory with search and category filters visible.
3. **Service guide:** open a service card and capture the separate guide page and sample steps.
4. **Application tracking:** enter a sample reference such as `NS-DEMO-1048` and capture the result.
5. **Notices:** capture the notice board and one of its links to another page.
6. **Mobile view:** narrow viewport showing responsive navigation and two-column service cards.

Use browser zoom at 100% and capture the page at a consistent viewport (for example 1440 × 900 desktop and 390 × 844 mobile). Mention in the report that tracker results, notices, service guidance, and reference numbers are mock data.

## Files

- `index.html` — page structure and sample portal content
- `services.html`, `service.html`, `track.html`, `notices.html` — the linked portal pages
- `logo.svg` — the shared custom portal logo
- `styles.css` — responsive visual design
- `app.js` — language toggle, search/filter, service guide content, and mock tracker interaction
