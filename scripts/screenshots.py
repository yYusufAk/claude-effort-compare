"""index.html'deki grafiklerin README için PNG görüntülerini alır (TR ve EN).
Takes PNG screenshots of the charts in index.html for the READMEs (TR and EN).

Gerekli / requires: pip install playwright && python -m playwright install chromium
Kullanım / usage:   python scripts/screenshots.py
"""
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PAGE = (ROOT / "index.html").as_uri()
SECTIONS = ["ne-zaman", "zeka", "maliyet", "hiz", "harita", "oran", "mantikli"]


def main() -> int:
    errors: list[str] = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for lang in ("tr", "en"):
            out = ROOT / "docs" / "img" / lang
            out.mkdir(parents=True, exist_ok=True)
            page = browser.new_page(viewport={"width": 1000, "height": 900}, device_scale_factor=2, color_scheme="light")
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.goto(f"{PAGE}?lang={lang}")
            page.wait_for_selector("#chart-ratio svg")
            for sec in SECTIONS:
                page.locator(f"#{sec}").screenshot(path=str(out / f"{sec}.png"))
            page.close()
        browser.close()
    if errors:
        print("Sayfa hataları / page errors:", *errors, sep="\n  ")
        return 1
    print("Tamam / done: docs/img/tr, docs/img/en")
    return 0


if __name__ == "__main__":
    sys.exit(main())
