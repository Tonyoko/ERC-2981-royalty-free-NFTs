import json
import os
from pathlib import Path
from typing import Optional

import typer
from PIL import Image

app = typer.Typer(help="Генератор JSON-метаданных для NFT из папки изображений")


def build_traits(image_path: Path):
    try:
        with Image.open(image_path) as img:
            width, height = img.size
            mode = img.mode
    except Exception:
        width, height, mode = 0, 0, "unknown"
    return [
        {"trait_type": "Width", "value": width},
        {"trait_type": "Height", "value": height},
        {"trait_type": "Mode", "value": mode},
    ]


@app.command()
def generate(
    images_dir: Path = typer.Argument(..., help="Папка с изображениями"),
    out_dir: Path = typer.Argument(..., help="Папка для JSON метаданных"),
    base_image_uri: Optional[str] = typer.Option(None, help="Базовый URI изображений (ipfs/https)"),
):
    out_dir.mkdir(parents=True, exist_ok=True)

    files = sorted([p for p in images_dir.iterdir() if p.suffix.lower() in {".png", ".jpg", ".jpeg"}])
    for idx, img_path in enumerate(files, start=1):
        name = f"RoyaltyNFT #{idx}"
        description = "Example NFT with ERC-2981 royalties"
        image_uri = f"{base_image_uri.rstrip('/')}/{img_path.name}" if base_image_uri else img_path.name
        metadata = {
            "name": name,
            "description": description,
            "image": image_uri,
            "attributes": build_traits(img_path),
        }
        with open(out_dir / f"{idx}.json", "w", encoding="utf-8") as f:
            json.dump(metadata, f, ensure_ascii=False, indent=2)
        typer.echo(f"Wrote {out_dir / f'{idx}.json'}")


if __name__ == "__main__":
    app()
