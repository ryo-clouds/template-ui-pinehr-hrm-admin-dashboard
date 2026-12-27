# PineHR — HRM Admin Dashboard Template

**HRM Admin Dashboard Template — PineHR, HTML CSS JavaScript HRMS UI Kit
with Employee Management, Attendance, Leave, Recruitment Kanban, Payroll UI
& Dark Mode, 15 Pages + 100 Icons**

A front-end HR dashboard kit in plain HTML, CSS and JavaScript.
**Zero build step** — no framework, no jQuery, no CDN. Open `index.html`
in a browser, or drop the folder on any static host.

Built by Ryota Clouds Nexus · GitHub: https://github.com/ryo-clouds

## What's inside

15 pages:

| Page | File |
|---|---|
| Overview dashboard | `index.html` |
| Employee directory (search, filter, sort, bulk select) | `employees.html` |
| Employee profile | `employee-profile.html` |
| Attendance | `attendance.html` |
| Leave (calendar + approvals) | `leave.html` |
| Shift schedule | `schedule.html` |
| Recruitment kanban (drag & drop) | `recruitment.html` |
| Job openings | `jobs.html` |
| Payroll UI | `payroll.html` |
| Performance | `performance.html` |
| Org chart | `org-chart.html` |
| Settings & roles | `settings.html` |
| Employee self-service | `self-service.html` |
| Components & icon gallery | `components.html` |
| Sign in | `login.html` |

Plus **100 custom HR line icons** in `assets/icons/` — individual SVGs,
a `sprite.svg`, and `icons.json`. 24px grid, 1.5 stroke, `currentColor`.

## Structure

```
pinehr/
  index.html … login.html     15 pages
  assets/
    css/tokens.css            design tokens — re-theme from here
    css/app.css               components & layout
    js/app.js                 interactions (vanilla JS)
    icons/                    100 SVG icons + sprite.svg + icons.json
    fonts/                    Fraunces + Instrument Sans (OFL, self-hosted)
    img/
  DESIGN.md                   design tokens & rules
  README.md
  LICENSE.md
```

## Quick start

1. Unzip.
2. Open `index.html` — everything works offline, fonts included.
3. Re-theme: edit the CSS variables in `assets/css/tokens.css`
   (brand pine, lime accent, surfaces, radius, fonts).
4. Replace the fictional Northwind Studio data with your backend/API.
   Search, filters, sorting, bulk select, kanban drag & drop, command
   palette (⌘K) and dark mode are wired in `assets/js/app.js`.

Dark mode follows the OS preference on first visit and persists via
`localStorage`. Responsive down to mobile (collapsible sidebar).
`prefers-reduced-motion` is respected.

## Important — what this is and isn't

This is a **front-end UI template**. It does not include a backend,
database, real authentication, or payroll/tax calculation, and it makes
no payroll compliance claims. The payroll screens are UI only; connect
your payroll provider or backend for real figures. All people, companies
and numbers in the demo are fictional.

## License

See `LICENSE.md`. In short: use it in your own projects and client work;
don't resell or redistribute the template itself.

Fonts: Fraunces and Instrument Sans, SIL Open Font License 1.1,
self-hosted in `assets/fonts/`.

---

Get the packaged version on Gumroad: https://ryoclouds.gumroad.com/l/pinehr-hrm-admin-dashboard-template

More work: https://github.com/ryo-clouds

Note: the OFL fonts are embedded as base64 in `assets/css/tokens.css` in this repository so the template runs as-is; the packaged Gumroad version ships the `.ttf` files in `assets/fonts/` (see `assets/fonts/OFL.txt`).
