# ASCII Garden

[Open the gallery](https://cengo12.github.io/ascii-garden/)

Choose a piece to open it, use the arrows to browse the current collection, or press ↻ to replay. A direct link such as [Blooming Lilies](https://cengo12.github.io/ascii-garden/#bloom) opens the viewer immediately. In animal scenes, open Controls to customize movement and appearance. Settings are saved separately for each species in the current browser.

## Artwork credits

- [Halil Çolak](https://halilcolak.com/en/kaynak-kodlar) created the 18 Python artworks. These studies and their custom opening experiments are archived outside the live collection.
- [chernobayv](https://github.com/chernobayv/asciiFlowers) and [arimecoa](https://github.com/arimecoa/GIVEAWAY-ASCII/blob/main/lily_bouquet.html) created the two animated lily studies.
- [Letter Curtain by arimecoa](https://github.com/arimecoa/GIVEAWAY-letter-curtain) responds to swipes and mouse movement. Optional camera tracking loads MediaPipe Hands from jsDelivr when selected.
- [DesignerStephen1](https://github.com/DesignerStephen1/ascii-animals) created the interactive animal engine. See the [MIT license](art/animals-license.txt).
- [Arpita Tech AI](https://github.com/Argupta99/creative-code-reels) created the seven Creative Code Reels in the gallery, taken from [Hamza Ghaffar’s copy](https://github.com/hamzaghaffar029/creative-code-reels-main). Sorry Teddy and Krishna are archived as silent videos.

Artwork and dependencies retain their authors' rights. Some reels use WebGL 2.

## Development

Serve this folder with `python -m http.server 8000` and visit [localhost](http://localhost:8000/). GitHub Pages publishes the repository root on main. No server-side Python process is needed.

To regenerate the Python artwork, install pygame-ce, Pillow and NumPy, then save the original scripts from Halil Çolak's pages in a separate directory using the page slugs in `catalog.js` as filenames (for example `fener-laleler.py`). Run `python render.py PATH_TO_SCRIPTS` from the repository root. The renderer skips existing WebP outputs and omits the desktop diagnostics overlay. Only use reviewed scripts, since rendering executes their code.
