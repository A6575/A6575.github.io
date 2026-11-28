"""
Generador de Código QR personalizado para tarjeta de presentación.
Exporta dos formatos listos para imprenta y uso digital:
1. SVG vectorial (con segno) -> ideal para imprenta sin pérdida de calidad.
2. PNG alta resolución (con qrcode + Pillow) -> con logo centrado y bordes redondeados.
"""

from pathlib import Path
import segno
import qrcode
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.moduledrawers.pil import RoundedModuleDrawer
from qrcode.image.styles.colormasks import SolidFillColorMask
from PIL import Image, ImageDraw

# Configuración principal
TARGET_URL = "https://a6575.github.io"
OUTPUT_DIR = Path(__file__).parent / "output"
LOGO_PATH = Path(__file__).parent.parent / "assets" / "logo.png"

# Paleta de marca (Opción 2 - Tinta oscura y Violeta eléctrico)
DARK_INK_HEX = "#1E1238"
DARK_INK_RGB = (30, 18, 56)       # #1E1238 (alto contraste para lectura segura)
BRAND_VIOLET_RGB = (108, 35, 226) # #6C23E2
BG_WHITE_RGB = (253, 252, 254)    # #FDFCFE


def generate_vector_svg(url: str, output_path: Path) -> None:
    """Genera un QR vectorial limpio en SVG para imprenta."""
    qr = segno.make(url, error="h")
    qr.save(
        str(output_path),
        scale=10,
        border=3,
        dark=DARK_INK_HEX,
        light="#FDFCFE",
    )
    print(f"[OK] SVG vectorial guardado en: {output_path}")


def generate_branded_png(url: str, logo_path: Path, output_path: Path) -> None:
    """Genera un QR PNG en alta resolución con módulos redondeados y logo centrado."""
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=24,
        border=3,
    )
    qr.add_data(url)
    qr.make(fit=True)

    img = qr.make_image(
        image_factory=StyledPilImage,
        module_drawer=RoundedModuleDrawer(),
        color_mask=SolidFillColorMask(
            back_color=BG_WHITE_RGB,
            front_color=DARK_INK_RGB,
        ),
    ).convert("RGBA")

    if logo_path.exists():
        logo = Image.open(logo_path).convert("RGBA")
        qr_width, qr_height = img.size

        logo_size = int(qr_width * 0.22)
        logo = logo.resize((logo_size, logo_size), Image.Resampling.LANCZOS)

        pad = int(logo_size * 0.14)
        bg_size = logo_size + pad * 2
        badge = Image.new("RGBA", (bg_size, bg_size), (0, 0, 0, 0))
        draw = ImageDraw.Draw(badge)
        draw.rounded_rectangle(
            [(0, 0), (bg_size, bg_size)],
            radius=int(bg_size * 0.22),
            fill=BG_WHITE_RGB + (255,),
            outline=BRAND_VIOLET_RGB + (255,),
            width=6,
        )
        badge.paste(logo, (pad, pad), logo)

        pos = ((qr_width - bg_size) // 2, (qr_height - bg_size) // 2)
        img.paste(badge, pos, badge)
    else:
        print(f"[AVISO] No se encontró el logo en {logo_path}. Se generó el QR sin logo central.")

    img.save(output_path, dpi=(300, 300))
    print(f"[OK] PNG alta resolución guardado en: {output_path}")


if __name__ == "__main__":
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    generate_vector_svg(TARGET_URL, OUTPUT_DIR / "qr_astrid_imprenta.svg")
    generate_branded_png(TARGET_URL, LOGO_PATH, OUTPUT_DIR / "qr_astrid_logo.png")
