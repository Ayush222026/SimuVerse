# Thevenin's Theorem Virtual Lab

A static HTML/CSS/JavaScript starter project for GitHub Pages.

## Files
- `index.html` — page structure and sections
- `style.css` — responsive UI and visual design
- `script.js` — component palette, sample circuit, properties panel and sample calculations

## Run locally
Open `index.html` in a modern browser. No build step or package installation is required.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Upload all files from this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for deployment and open the Pages URL shown in Settings → Pages.

GitHub Pages serves static HTML, CSS and JavaScript files.

## Important scope note
This is a front-end learning prototype. The canvas lets users add and edit visual components, and the included calculation routine evaluates the stated sample voltage-divider topology. It does **not** yet solve arbitrary user-wired circuits, perform general nodal/MNA analysis, or validate arbitrary wire connections. Those require a circuit graph model and a numerical solver before presenting the tool as a complete general-purpose circuit simulator.
