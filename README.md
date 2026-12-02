# Kill Verity's

A block-style 3D arena shooter that runs in the browser (three.js r128).

## Files
- `index.html` – the page: menus, HUD and overlays
- `css/style.css` – all styles
- `js/game.js` – the whole game: maps, weapons, bots, loadout, aim trainer, online mode

## Run it in VS Code
1. Open this folder in VS Code (File → Open Folder).
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.

Or, with Node.js installed, run in the terminal:

```
npx serve .
```

and open the address it prints. An internet connection is needed, because three.js and the fonts load from a CDN.

## Notes
- **PLAY ONLINE** only works inside the claude.ai artifact page (it uses Claude's room feature). When run locally it shows a message and the rest of the game works normally.
- Loadout, skins, wraps, keybinds and best scores are saved in the browser's localStorage.

## Where to change things in `js/game.js`
- `MAPS` – all maps (each has a `build(B)` function)
- `GUNS` – weapons, melee and utilities (damage, fire rate, magazine…)
- `SKINS`, `WRAPS` – weapon looks
- `NAMES`, `COLS`, `HEADS`, `face()` – bot names, colours and faces
- `DIFF` – bot difficulty
- `KDEF` – default key bindings
