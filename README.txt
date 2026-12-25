TAKI'S SOCCER 2027 — INSTALL PACKAGE

FILES TO ADD/REPLACE IN THE ROOT OF THE EXISTING Balling REPOSITORY

1. Add the three PNG files inside an "icons" folder:
   icons/icon-192.png
   icons/icon-512.png
   icons/icon-512-maskable.png

2. Replace manifest.webmanifest with the included file.

3. Replace sw.js with the included file.

4. Add install-prompt.js to the repository root.

5. Make ONE small edit to the existing index.html:
   Add this line immediately before </body>:
   <script src="./install-prompt.js" defer></script>

   Do not replace the existing index.html or delete its existing scripts/game code.
   The current index already has its own PWA install button and service-worker
   registration. This new script adds a welcome install dialog and manual
   install instructions for browsers that do not expose the native prompt.

QR / LINK BEHAVIOUR
- The QR code must point to the published HTTPS site URL, not to a local file.
- After GitHub Pages is enabled, use:
  https://abdulsammedtakiyudeen-bot.github.io/Balling/
- Scanning the QR opens the site. The install dialog then appears on that device.
- The browser only permits a true one-tap native install prompt when its
  installability requirements are met. Otherwise the dialog explains the
  browser menu steps.

IMPORTANT
- Keep the existing game code and its local saved progress.
- GitHub Pages must be enabled and the site must use HTTPS.
