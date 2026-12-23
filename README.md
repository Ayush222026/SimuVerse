# Thevenin's Theorem Virtual Laboratory

## Project files
- `index.html` — complete self-contained website (HTML, CSS and JavaScript are inside this file).

## Run locally
Open `index.html` in Chrome, Edge or Firefox. An internet connection is needed for the Chart.js, jsPDF and Google Fonts CDN resources.

## Publish on GitHub Pages
1. Create a new GitHub repository.
2. Upload `index.html` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Open the URL shown in the Pages section after deployment completes.

## Important testing notes
The uploaded page contains a sample-circuit experiment, charts, observation table, quiz, PDF report, and a drag/drop circuit-builder with an MNA-style solver. Test the builder with simple circuits first. Circuit solver edge cases, source polarity, floating nodes, current-source configurations, and Thevenin extraction should be validated before using it as a graded or production lab. The built-in fixed experiment formulas describe the specific R1/R2/R3 topology shown in the page; they are not a general formula for every custom circuit.
