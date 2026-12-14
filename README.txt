NIGHT ARCADE — WEBSITE STARTER

WHAT'S INCLUDED
- index.html: the website page and game player
- style.css: dark theme design
- app.js: search, category filters, game cards and in-page player
- games.js: the list where you register your HTML games
- games/: put your game HTML files and their supporting assets here

HOW TO ADD A GAME
1. Copy the game's HTML file into the games folder.
2. Open games.js.
3. Add an entry inside the GAMES array, for example:

   {
     title: "Subway Game",
     file: "games/subway.html",
     category: "Arcade",
     description: "Run and dodge obstacles.",
     icon: "🏃"
   }

4. Save games.js and upload/commit the updated website folder.
5. Open your website and click the new game card.

IMPORTANT
- This starter does not include any game files.
- The HTML game and its assets must be uploaded to your hosting provider too.
- Keep filenames and folder paths exactly the same, including capitalization.
- If a game depends on server-side code, APIs, or special browser permissions,
  it may need extra setup and might not work inside an iframe.
- For large collections, host the site shell separately from large game assets
  (for example, object storage/CDN). Your hosting provider may have file,
  bandwidth, or storage limits.
