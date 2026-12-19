# Personal Profile Portfolio

A responsive personal profile and portfolio landing page built with React and Vite. The page includes a profile introduction, technical skills, selected projects, and a light/dark theme.

## Setup and run

Requirements: Node.js and npm.

1. Open a terminal in this project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite in your browser.

To create a production build, run `npm run build`. To serve that build locally, run `npm run preview`.

## Features

- Responsive layout for desktop and mobile screens.
- Profile name, role, introduction, biography, and initials-based avatar.
- Three technical skills with short descriptions.
- Project cards with technology tags and optional source and live-demo links.
- Light/dark theme toggle that follows the system preference initially and saves the selected theme in browser storage.
- Copy-email button with accessible success or fallback feedback, plus a direct email link.
- Keyboard focus indicators, reduced-motion support, and semantic page sections.
- Inline SVG favicon; no favicon or UI package dependency.

## Project structure

```text
personal-profile-card/
├── index.html          # HTML shell, metadata, favicon, and React mount point
├── package.json        # Dependencies and npm scripts
├── package-lock.json   # Locked dependency versions
├── src/
│   ├── App.jsx         # Page layout, reusable UI pieces, and interactive state
│   ├── content.js      # Editable profile, skills, projects, and URL validation
│   ├── main.jsx        # React application entry point
│   └── styles.css      # Theme tokens, components, responsive layout, and motion
└── .gitignore          # Excludes node_modules and dist
```

## Personalize the page

Edit `src/content.js` to replace the sample name, role, email, profile copy, skills, and project details. Add a project's `sourceUrl` or `liveUrl` to show its corresponding link; leave either value empty to hide that link. Only HTTP and HTTPS project URLs are rendered.

## Main implementation decisions

- **React with Vite:** React keeps the page sections and project cards reusable, while Vite provides a small setup and quick development/build commands.
- **Content separated from presentation:** `content.js` keeps personal details and project data easy to update without editing the page structure.
- **CSS custom properties for themes:** Shared design tokens keep light and dark colors consistent without a styling dependency.
- **Browser storage for theme preference:** The chosen theme persists locally without requiring an account or backend; the system preference is used when no saved choice exists.
- **Optional, validated project links:** Empty links stay hidden, and external links are limited to HTTP or HTTPS.
- **Minimal dependencies:** The app uses React, React DOM, and Vite without an additional component, icon, routing, or state library.
