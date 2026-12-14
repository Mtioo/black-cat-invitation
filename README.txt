BLACK CAT INVITATION — QUICK EDIT GUIDE

FILES
- index.html : page structure and the visible text.
- style.css  : colors, sizes, spacing, layout, and animations.
- script.js  : password, moving NO button, YES celebration, and music playback.
- assets/    : put the audio file here.

OPEN THE PROJECT
1. Extract the ZIP file.
2. Open VS Code.
3. Choose File > Open Folder.
4. Select the extracted folder: black-cat-invitation-project.
5. Open index.html in a browser, or use the VS Code Live Server extension.

EASY CHANGES
1) Change the password:
   Open script.js and edit INVITE_PASSWORD near the top.

2) Change the invitation wording:
   Open index.html. Search for the text you want to change.
   The main heading, invitation question, and small subtitle are clearly labeled in the HTML.
   The text that changes after YES is set in script.js inside acceptDate().

3) Change colors:
   Open style.css and edit the variables at the top inside :root.
   --page is the initial dark background.
   --accent is the icy blue highlight.
   --pink-page is the background after YES.
   --pink-ink is the text color after YES.

4) Add the song:
   Put your audio file in the assets folder and name it exactly:
   tie-that-binds.mp3
   The page will try to play it after the YES button is clicked. No audio is included in this ZIP.
   Use an audio file you have the right to use.

5) Change the words shown after YES:
   In index.html, find the four lines inside <div class="love-notes">.
   Edit those lines directly; the staggered animation stays in place.

NOTES
- Password accepts English 19, Persian ۱۹, and Arabic ١٩ by default.
- The NO button is designed to move only inside its outlined answer area.
- The project is plain HTML/CSS/JavaScript. No installation or build step is required.
