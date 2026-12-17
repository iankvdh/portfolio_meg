"""Optimiza las fotos originales de Meg para el repo.

Uso:
    python3 scripts/optimizar-fotos.py <carpeta-originales> <carpeta-destino>

Por cada subcarpeta conocida de los originales (por ejemplo `fotos/TOUCHE
SPORT`), escribe JPEG livianos en `<destino>/<marca>/<marca>-NN.jpg`:

- Lado largo a 2400 px (las fichas técnicas a 3000 px, para que se lean).
- Orientación aplicada y metadatos eliminados (EXIF, GPS, datos de cámara).
- PNG y otros formatos pasan a JPEG calidad 85.

Astro después genera AVIF/WebP en varios tamaños a partir de estos
archivos, así que no hace falta comprimir más. Los originales quedan fuera
del repo (`fotos/` está en .gitignore).
"""

import sys
from pathlib import Path

from PIL import Image, ImageOps

# carpeta original -> (marca, prefijo del archivo, lado largo máximo)
CARPETAS = {
    "TOUCHE SPORT": ("touche-sport", "touche", 2400),
    "FICHAS TECNICAS": ("touche-sport", "ficha", 3000),
    "PLAYBOY": ("playboy", "playboy", 2400),
    "YVETTE": ("yvette", "yvette", 2400),
}
EXTENSIONES = {".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"}


def optimizar(origen: Path, destino: Path, lado_max: int) -> None:
    with Image.open(origen) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((lado_max, lado_max), Image.Resampling.LANCZOS)
        # Sin `exif=`: Pillow no copia los metadatos del original.
        im.save(destino, "JPEG", quality=85, optimize=True, progressive=True)


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    originales, salida = Path(sys.argv[1]), Path(sys.argv[2])
    for carpeta, (marca, prefijo, lado_max) in CARPETAS.items():
        dir_origen = originales / carpeta
        if not dir_origen.is_dir():
            print(f"(no está {dir_origen}, se saltea)")
            continue
        dir_destino = salida / marca
        dir_destino.mkdir(parents=True, exist_ok=True)
        archivos = sorted(
            p for p in dir_origen.iterdir() if p.suffix.lower() in EXTENSIONES
        )
        for i, archivo in enumerate(archivos, start=1):
            destino = dir_destino / f"{prefijo}-{i:02d}.jpg"
            optimizar(archivo, destino, lado_max)
            kb = destino.stat().st_size // 1024
            print(f"{archivo.name} -> {destino} ({kb} KB)")


if __name__ == "__main__":
    main()
