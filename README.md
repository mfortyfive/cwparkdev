# cwpark.dev

The personal site of Chan Park, a full-stack developer, live at [cwpark.dev](https://cwpark.dev).

It's a single page styled like a vintage CRT terminal: phosphor text with a soft glow, scanlines, a blinking cursor, and a brief flicker as the screen powers on.

## What's on the page

- **About:** a short introduction.
- **Skills:** programming languages as logo tiles, plus frameworks, tools and software as tags.
- **Experience:** each role with its company, years and the skills it used.
- **Education** and **Certifications**.
- **Projects.**
- **Contact:** how to reach me (through LinkedIn; no email address is published), plus GitHub and LinkedIn links with their addresses.

A DOS-style status bar along the bottom of the window shows the section you're in and how far down the page you are. Press **1–8** to jump to a section, or **T** to open a theme dialog with five themes: Terminal (amber), Mainframe (green), Arcade (cyan), Console (gray) and Dot Matrix (light). The chosen theme is remembered. On phones the status bar shows just the theme button and the copyright.

## Built with

- React 19 and TypeScript, built with Vite
- Logos from [Simple Icons](https://simpleicons.org) and [Devicon](https://devicon.dev)
- The VT323 font, served from the site itself
- Hosted on Amazon S3 behind CloudFront

## Running it locally

Requires Node.js.

```
npm install
npm run dev
```

The dev server opens the site in Chrome. Other scripts:

| Command | What it does |
|---|---|
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Runs oxlint |
| `npm run deploy` | Builds and uploads the site to S3 (needs AWS credentials) |

## Where things are

- `src/content.ts`: all of the site's text and data. Edit this to change what the page says.
- `src/types.ts`: shared types for the content, themes and logos.
- `src/components/`: one component per section, plus the status bar and theme dialog.
- `src/index.css`: the theme colors and CRT effects.
- `scripts/deploy.ps1`: the deploy script.
