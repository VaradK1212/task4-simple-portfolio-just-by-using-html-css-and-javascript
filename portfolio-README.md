# Varad — Web Development Portfolio

A multi-page portfolio site built to showcase my web development internship projects, with persistent state, and an interactive project catalog. Built with vanilla HTML, CSS, and JavaScript — no frameworks, no build step.

**[Live Demo](#)** · Built as Internship Task 4

## Overview

This is a four-page portfolio for a web development intern, designed to demonstrate three core front-end skills beyond static layout: client-side data persistence, interactive filtering/sorting, and a properly structured multi-page site sharing one design system. Rather than a single scrolling page, it's organized the way a small production site actually would be — separate pages for Home, Projects, Skills, and Contact, all backed by one stylesheet and one script file.

## Features

- **Local Storage Persistence** — Theme choice, bookmarked/starred projects, last-used project filters, and an in-progress contact form draft all survive a page reload or navigation between pages, with no backend involved.
- **Interactive Filter & Sort** — The Projects page supports filtering by category and by tag (multi-select), a "saved only" toggle, and sorting by newest, oldest, complexity, or A–Z — all client-side and instantly reflected in the grid, including an empty-state message when a filter combination returns nothing.
- **Persistent Bookmarks** — Star any project and it stays starred across every page, with a live saved-count badge in the nav.
- **Multi-Page Architecture** — Four real pages (`index.html`, `projects.html`, `skills.html`, `contact.html`) sharing a single `style.css` and `script.js`, rather than one long document.
- **Animated Skill Bars** — Proficiency bars grouped by category (Core, Applied, Tooling), animated in on scroll via `IntersectionObserver`.
- **Validated Contact Form** — Inline validation with autosaving drafts, so closing the tab mid-message doesn't lose your progress.
- **Dark / Light Theme Toggle** — Preference is remembered between visits.
- **Scroll-Reveal Animations** — Project cards fade and lift into view as they enter the viewport.

## Tech Stack

- HTML5
- CSS3 (custom properties, Grid, Flexbox, media queries)
- Vanilla JavaScript (ES6+, DOM manipulation, `localStorage`, `IntersectionObserver`)
- Google Fonts: Space Grotesk, IBM Plex Sans, JetBrains Mono

## Project Structure

```
├── index.html      # Home — intro, live stats, what the site demonstrates
├── projects.html   # Project catalog — filter, sort, bookmark
├── skills.html      # Grouped, animated skill bars
├── contact.html    # Validated contact form with draft autosave
├── style.css        # Shared design tokens, layout, and components
├── script.js         # Shared theme toggle, bookmark logic, storage helpers
└── README.md
```

## Getting Started

1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/varad-portfolio.git
   ```
2. Open `index.html` in your browser — that's it, no build tools or dependencies needed.

> Note: keep all files in the same folder when hosting or sharing — the pages reference `style.css` and `script.js` by relative path.

## What This Project Demonstrates

This was built as part of an internship task covering:
1. **Data persistence with local storage** — theme, bookmarks, filters, and form drafts all persist across page reloads and navigation.
2. **Interactive interfaces for filtering and sorting data** — a fully client-side project catalog with combinable filters and multiple sort orders.
3. **A professional, multi-page website** — real page-to-page navigation with a consistent, shared design system rather than a single-file layout.

## Disclaimer

Project descriptions reflect real internship work; stats (months interned, etc.) are illustrative for the portfolio's own display purposes.

## License

This project is open source and available for learning purposes.
