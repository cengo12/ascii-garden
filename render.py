"""Render Halil Çolak's original Python stills for the gallery. Pass a directory of downloaded .py files named by page slug."""
import os, sys, runpy, gc
from pathlib import Path
os.environ.update(SDL_VIDEODRIVER='dummy', SDL_AUDIODRIVER='dummy')
import pygame
from PIL import Image
pygame.init()
pygame.display.set_mode((1,1))
for path in Path(sys.argv[1]).glob('*.py'):
    target = Path('renders') / (path.stem+'.webp')
    if target.exists(): continue
    print(path.stem,flush=True)
    source = runpy.run_path(str(path))
    painter = source['Painter'](source['WIDTH'],source['HEIGHT'])
    # Credits are shown in the gallery footer instead of the desktop status overlay.
    source['Painter']._draw_hud = lambda *args, **kwargs: None
    surface = painter.draw()
    image = Image.frombytes('RGB',surface.get_size(),pygame.image.tobytes(surface,'RGB'))
    image.save(target,quality=93,method=4)
    del painter, surface, image, source
    gc.collect()
