# ASCII Garden

[Open the gallery](https://cengo12.github.io/ascii-garden/)

Choose a piece to open it, use the arrows to browse the current collection, or press ↻ to replay. A direct link such as [Lantern Tulips](https://cengo12.github.io/ascii-garden/#fener-laleler) opens the viewer immediately. Favorites stay in the current browser.

## Artwork credits

- [Halil Çolak](https://halilcolak.com/en/kaynak-kodlar) created the 18 Python artworks. The cards use his covers. The viewer uses full-resolution Python renders and an original drawing sequence in `opening.js`. It holds the complete image after the opening. Select the canvas to finish early. Reduced-motion mode skips this effect.
- [chernobayv](https://github.com/chernobayv/asciiFlowers) and [arimecoa](https://github.com/arimecoa/GIVEAWAY-ASCII/blob/main/lily_bouquet.html) created the two animated lily studies.
- [DesignerStephen1](https://github.com/DesignerStephen1/ascii-animals) created the interactive animal engine. See the [MIT license](art/animals-license.txt).
- [Arpita Tech AI](https://github.com/Argupta99/creative-code-reels) created the 14 Creative Code Reels, taken from [Hamza Ghaffar’s copy](https://github.com/hamzaghaffar029/creative-code-reels-main). Sorry Teddy and Krishna are silent video renders of the Python projects. The two portrait tools use sample artwork from Halil Çolak until a visitor chooses a local image. Photo processing runs in the browser.

Artwork and dependencies retain their authors' rights. Some reels use WebGL 2 and the Love Heart scene loads additional fonts from jsDelivr.

## Development

Serve this folder with `python -m http.server 8000` and visit [localhost](http://localhost:8000/). GitHub Pages publishes the repository root on main. No server-side Python process is needed.

To regenerate the Python artwork, install pygame-ce, Pillow and NumPy, then save the original scripts from Halil Çolak's pages in a separate directory using the page slugs in `catalog.js` as filenames (for example `fener-laleler.py`). Run `python render.py PATH_TO_SCRIPTS` from the repository root. The renderer skips existing WebP outputs and omits the desktop diagnostics overlay. Only use reviewed scripts, since rendering executes their code.
