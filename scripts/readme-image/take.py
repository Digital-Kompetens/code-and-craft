"""
Takes the picture of the app at the top of README.md: the first visit,
with the missions panel open on mission 1, as a new participant sees it.

Needs Python 3, Playwright, Pillow and the built app. The built app shows main
only, like the published site, so local branches and changes not yet
committed stay out of the picture:

    pip install playwright pillow
    python -m playwright install chromium
    npm run build
    npm run preview
    python scripts/readme-image/take.py

Optional arguments: the world (bar, inn or cafe, default bar) and the
address of the app (default http://localhost:4173/).

    python scripts/readme-image/take.py cafe

Retake the picture when the scene or the panel changes.
"""

import io
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent.parent.parent / "docs" / "images" / "app-missions-panel.png"
WORLD = sys.argv[1] if len(sys.argv) > 1 else "bar"
URL = sys.argv[2] if len(sys.argv) > 2 else "http://localhost:4173/"

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    # Same storage as a first visit, except the chosen world. Motion off so
    # nothing is caught halfway through an animation.
    page.add_init_script(
        f"""
        localStorage.clear();
        localStorage.setItem('code-and-craft:world', JSON.stringify('{WORLD}'));
        localStorage.setItem('code-and-craft:settings:motion', 'false');
        """
    )
    page.goto(URL, wait_until="networkidle")
    page.wait_for_timeout(500)
    png = page.screenshot()
    browser.close()

# Smaller file, same colours. Fewer colours would change the ticks, whose
# colour is part of what the picture shows.
OUT.parent.mkdir(parents=True, exist_ok=True)
Image.open(io.BytesIO(png)).convert("RGB").save(OUT, optimize=True)

print(f"Saved {OUT}")
