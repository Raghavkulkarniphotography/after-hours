DROP-IN 3D CHARACTER MODELS
===========================
The game ships with procedural placeholder characters (clearly NOT final-quality).
To replace one with a real model, put a GLB file here named after the character id:

  ceo.glb     -> the CEO
  nadia.glb   -> the existing secretary
  isha.glb    -> the new secretary

(Characters you duplicate in the studio get an id like "nadia-2"; name the file the same.)

Requirements for a GLB:
 - Humanoid, facing +Z, feet at y = 0, about 1.75 units tall (metres).
 - Materials named with the words "skin", "hair" or "eye" will be tinted by the studio
   colour pickers automatically.
 - Animation clip names are matched by keyword (case-insensitive):
   "idle", "walk", "sit", "talk" (falls back to idle if a clip is missing).
 - Use only models you have the licence to redistribute (e.g. your own, CC0, or purchased
   with a redistribution licence). Compress with gltf-transform / Draco for faster loading.

If a file is missing or fails to load, the game silently falls back to the placeholder.
