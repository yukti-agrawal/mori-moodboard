# MORI — Mood Archive

A responsive, Pinterest-inspired creative moodboard built with **HTML, CSS and vanilla JavaScript**. No framework, build step, or package installation is required.

## Features

- Responsive masonry-style inspiration board
- Category filters and live search
- Save/unsave cards (persisted in `localStorage`)
- Saved-only view and saved counter
- Image preview modal (click a card)
- Shuffle layout
- Light/dark theme toggle (persisted)
- CSS 3D hero object, floating animation, and subtle card tilt
- Mobile navigation

## Run locally

1. Download and unzip the project.
2. Open the `mori-moodboard` folder in VS Code.
3. Open `index.html` in your browser, or use the **Live Server** extension in VS Code.

There are no dependencies to install.

## Push to GitHub

Create an empty repository on GitHub, for example `mori-moodboard`. In the VS Code terminal, run these commands from this project folder:

```bash
git init
git add .
git commit -m "Create MORI moodboard website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mori-moodboard.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If Git asks you to sign in, complete the GitHub authentication prompt.

## Deploy on Vercel

### Option A — Import from GitHub (recommended)

1. Sign in at [vercel.com](https://vercel.com/).
2. Select **Add New → Project**.
3. Import your `mori-moodboard` GitHub repository.
4. In project settings, keep **Framework Preset: Other**.
5. Leave **Build Command** and **Output Directory** blank/default. This is a static site.
6. Click **Deploy**.

Vercel will provide a public URL ending in `.vercel.app`. Future pushes to the connected GitHub branch will trigger a new deployment automatically.

### Option B — Deploy with Vercel CLI

Install Node.js first, then run:

```bash
npm install -g vercel
vercel
```

Follow the prompts and confirm the project settings. For a production deployment:

```bash
vercel --prod
```

## Customize

- Edit the text and cards in `index.html`.
- Change colors, spacing, typography, and responsive styles in `styles.css`.
- Add interactions in `script.js`.
- Replace the Unsplash image URLs in `index.html` with your own image URLs if desired.

## Notes

- The Google Fonts and Unsplash images are loaded from the internet, so those parts need a connection.
- Saved cards and theme preference are stored in the visitor's browser using `localStorage`; no account or backend is required.
- This project is a static front-end application. Features such as user accounts, cloud-synced collections, or uploading images would require a backend or database.
