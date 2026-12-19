# AFTER HOURS (18+)
A browser 3D office-romance simulation. All characters are fictional adults; all romance is consensual.

## What works in this version
Main menu · Character Studio (live 3D preview, rotate, body sliders, colours, hairstyle, personality, save/edit/duplicate/delete) · 3D office scene · Chapter 1 (The Interview) with branching choices · six-stat relationship tracking for all three pairs · auto-saved progress (browser storage).

## Not yet included (honest list)
Chapters 2–5, walking/sitting animations, wardrobe items beyond colours, audio. **Characters are clearly-labelled placeholder figures, not final realistic models.** For realistic characters you need rigged .glb models (with morph targets + animations) from a source you have a licence for. Put them in `public/models/characters/` and register them in `src/assets.js`.

## Run on your computer
1. Install Node.js (LTS) from nodejs.org.
2. Open a terminal in this folder. 3. `npm install` 4. `npm run dev` 5. Open the address it prints.

## Upload to GitHub
1. Create a new repository on github.com (e.g. `after-hours`).
2. Click **Add file → Upload files** and drag in **everything inside** this folder, including the hidden `.github` folder (turn on "show hidden files": Mac Cmd+Shift+. / Windows View → Hidden items). Do NOT upload `node_modules`.
3. Commit to the `main` branch.

## Deploy
1. Repository **Settings → Pages → Source: GitHub Actions**.
2. Open the **Actions** tab to watch the "Deploy to GitHub Pages" run (about 2 minutes).
3. Your game appears at `https://USERNAME.github.io/REPO-NAME/`.

The base path is set automatically from your repository name. To override, set `VITE_BASE` (e.g. `VITE_BASE=/after-hours/ npm run build`).

## Adding story
Copy `src/story/chapter1.js` to `chapter2.js`, edit the nodes, and register it in `src/store.js` (`chapters`).
