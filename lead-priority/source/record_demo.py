"""Generate a labeled animated terminal replay from actual offline CLI output."""

from __future__ import annotations

import subprocess
import sys
import textwrap
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent


def main():
    result = subprocess.run(
        [sys.executable, "-X", "utf8", "run.py", "--mode", "replay"],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    destination = ROOT / "examples"
    destination.mkdir(exist_ok=True)
    # Only copy the explicitly synthetic outputs from this exact run.
    marker = "Saved CSV, audit, summary, and review.html to "
    folder = next(
        line.split(marker, 1)[1] for line in result.stdout.splitlines() if line.startswith(marker)
    )
    source = (ROOT / folder).resolve()
    if (ROOT / "outputs").resolve() not in source.parents:
        raise ValueError("Unexpected CLI output directory")
    for name in ("ranked_leads.csv", "audit.jsonl", "summary.json", "review.html"):
        (destination / name).write_bytes((source / name).read_bytes())
    (destination / "terminal-output.txt").write_text(result.stdout, encoding="utf-8")
    font_path = Path("C:/Windows/Fonts/consola.ttf")
    font = (
        ImageFont.truetype(str(font_path), 18) if font_path.exists() else ImageFont.load_default(18)
    )
    lines = ["$ python run.py --mode replay", ""]
    for line in result.stdout.splitlines():
        lines.extend(textwrap.wrap(line, width=103) or [""])
    frames = []
    counts = list(range(2, len(lines) + 1, 2))
    if counts[-1] != len(lines):
        counts.append(len(lines))
    for count in counts:
        canvas = Image.new("RGB", (1240, 820), "#102c32")
        draw = ImageDraw.Draw(canvas)
        draw.rounded_rectangle((24, 20, 1216, 70), radius=10, fill="#194149")
        draw.text(
            (43, 33),
            "LEAD PRIORITY / ACTUAL CLI OUTPUT / OFFLINE REPLAY / NO LLM",
            font=font,
            fill="#8de5bf",
        )
        visible = lines[:count][-26:]
        for index, line in enumerate(visible):
            color = "#88e3bd" if line.startswith(("$", "L00", "L010")) else "#deebe8"
            draw.text((40, 92 + index * 25), line, font=font, fill=color)
        draw.text(
            (40, 778),
            "Synthetic data | No CRM updates | All results require human review",
            font=font,
            fill="#91b4b4",
        )
        frames.append(canvas.convert("P", palette=Image.Palette.ADAPTIVE))
    durations = [850] * len(frames)
    durations[-1] = 5000
    frames[0].save(
        destination / "demo.gif",
        save_all=True,
        append_images=frames[1:],
        duration=durations,
        loop=0,
        optimize=True,
    )
    print(f"Saved {len(frames)} frames and synthetic run outputs to examples/")


if __name__ == "__main__":
    main()
