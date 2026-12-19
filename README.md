# AFTER HOURS

*Every office has secrets. Some begin after working hours.*

A browser-based 3D office-life and relationship story. You play a CEO who has to hire a second secretary. Everything you say is remembered. All characters are fictional adults, and all romance is consensual.

**Status: playable foundation (v0.1).** What works today and what does not is listed honestly below.

---

## What is in this version

Working:
- Main menu, Continue, New game, Load game, Chapters, Settings, Pause menu
- **Chapter 1, The Interview** (about 55 story nodes, many branches, 3 different endings)
- Relationship system between all three pairs (trust, attraction, chemistry, respect, jealousy, emotional connection), with fixed cross-reactions (warmth shown to one secretary can be noticed by the other)
- Dialogue history, conditional dialogue based on earlier choices, chapter recap
- One detailed 3D office floor: reception, CEO cabin, two workstations, meeting room, lounge, pantry, corridor
- Cinematic camera shots (wide, close-up, over-the-shoulder, two-shot) that follow the characters
- Character animation: idle, walking, sitting, standing, talking, listening, looking around, 9 facial expressions, blinking, mouth movement while speaking
- **Character studio**: skin, body proportions, face shape, eye colour, hair style and colour, makeup, outfits (8 female, 6 male) with recolouring, shoes, accessories. Save, rename, duplicate, delete, reset, and assign a saved character to a story role
- In-game wardrobe (Pause menu) that changes outfits live in the scene
- "Explore the office" mode: walk the CEO between rooms, or use a free camera
- Saves in your browser (LocalStorage): 3 slots plus an autosave. Refreshing the page does not lose progress

**Not finished, on purpose (nothing here is faked):**
- **Characters are placeholder mannequins**, built from simple shapes. They respond to every studio option, but they are *not* final-quality realistic people. Realistic characters need real 3D model files (see "Real 3D characters" below). I could not create or download licensed realistic character models inside this build environment.
- Chapters 2 to 5 are **not written**. They appear in the Chapters screen as "not written yet". The system for adding them is ready (see "Adding chapters").
- No audio yet. No lip-sync from audio (the mouth moves while text is typing).
- Not tested in a real browser by me. The project builds cleanly, the story data passes an automatic check, and I played all Chapter 1 paths with a script, but the 3D visuals have not been looked at on a screen. Expect to adjust camera angles or furniture once you see it.

---

## A. Run it on your computer

1. Install **Node.js** (the "LTS" version) from https://nodejs.org
2. Extract the ZIP. Open a terminal inside the `after-hours` folder.
3. Install: `npm install`
4. Start: `npm run dev`
5. Open the address it prints (usually http://localhost:5173)

Other commands: `npm run build` (make the final site in `dist/`), `npm run preview` (try the built site), `npm run check` (validate story data).

## B. Upload to GitHub

1. Create a GitHub account if you need one, then click **New repository**. Name it anything, for example `after-hours`. Make it **Public**. Do not tick "Add a README".
2. On the new empty repository page click **uploading an existing file**.
3. Open the extracted `after-hours` folder. Select **everything inside it** (not the folder itself) and drag it into the browser.
4. **Important: the hidden `.github` folder must be uploaded.** It holds the deploy workflow. On Windows, in File Explorer turn on View, Show, Hidden items. On Mac press Cmd + Shift + . in Finder. If drag and drop skips it, see the tip below.
5. Do **not** upload `node_modules` or `dist` (they are not in the ZIP anyway).
6. Scroll down and click **Commit changes**.

Tip if `.github` will not upload: on the repository page click **Add file, Create new file**, type `.github/workflows/deploy.yml` as the name, and paste the contents of that file from the ZIP.

## C. Deploy with GitHub Pages

1. In your repository open **Settings**, then **Pages** (left menu).
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Open the **Actions** tab. You will see "Deploy AFTER HOURS to GitHub Pages" running (about 1 to 2 minutes). A green tick means it worked. If you uploaded before step 2, click the workflow, then **Run workflow**.
4. Your game is at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/`. The exact link is also shown in Settings, Pages.

### The base path (usually you change nothing)
The workflow sets the base path **automatically from your repository name**, so `after-hours` becomes `/after-hours/`. If your repository is named `YOUR-USERNAME.github.io` it uses `/`. To force a value, open `.github/workflows/deploy.yml` and change the "Work out the base path" step. For a local build: `VITE_BASE=/my-repo/ npm run build`. With no setting at all the build uses `./`, which also works on any Pages address.

If the page is blank after deploying: check the Actions tab for a red cross, and make sure Pages Source is **GitHub Actions**.

---

## Real 3D characters (the main thing still needed)

Put GLB files in `public/models/`, named after the character id:

| File | Character |
|---|---|
| `ceo.glb` | The CEO |
| `nadia.glb` | Existing secretary |
| `isha.glb` | New secretary |

The game detects them automatically and falls back to the placeholder if a file is missing or broken. Details are in `public/models/README.txt`: humanoid, facing +Z, about 1.75 m tall, materials named with "skin", "hair" or "eye" get tinted by the studio colours, and animation clips named with "idle", "walk", "sit" or "talk" are played automatically.

Where to get them: make characters with **Ready Player Me**, **VRoid**, **Blender** or **MetaHuman**, or buy from a marketplace. **Check each licence allows redistribution in a web game.** Compress files (Draco or gltf-transform) so they load fast. Honest limits: outfit changes in the studio currently only affect the placeholder; a GLB keeps its own clothes, and swapping modular clothing on a GLB would need a model made with separate clothing meshes (that part is not built).

## Adding chapters

1. Copy `src/data/story/chapter1.js` to `chapter2.js`.
2. Edit the nodes. Each node is one line of dialogue or narration (format explained at the top of `chapter1.js`). Choices carry `effects` (relationship changes and flags) and `next`.
3. In `src/data/story/index.js` import it and set `available: true` for that chapter.
4. Run `npm run check`. It finds broken links, unknown positions and unreachable nodes.

Story text is kept out of the game code on purpose. New standing positions go in `src/data/office.js`. New outfits and hairstyles go in `src/data/wardrobe.js`.

## Project map

```
src/data/story/     chapters (story content only)
src/data/office.js  positions, locations, camera shots
src/data/wardrobe.js outfits, colours, default characters
src/systems/        story engine, relationships, saves
src/store/          game state (Zustand)
src/components/     characters/ game/ customization/ screens/ ui/
src/styles/         styles.css
public/models/      drop-in GLB characters
.github/workflows/  deploy.yml
```

## Saves and cloud saves later
Saves use `localStorage` through one small adapter in `src/systems/save.js`. To add Supabase later, write a backend object with the same methods (`read`, `write`, `remove`, `has`) and swap it in. Saves are per browser and per website address. Clearing site data deletes them.

## Credits and licences
All code, story and the placeholder characters are original to this project. Fonts (Newsreader, Instrument Sans) load from Google Fonts. No copyrighted characters or third-party 3D assets are included.
