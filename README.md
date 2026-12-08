# A6575.github.io

Linktree-style digital business card and personal landing page for **Astrid Alvarado** (*AI Developer | Software Engineer*), hosted on GitHub Pages: [https://a6575.github.io](https://a6575.github.io).

## Features

- **Main Links**: Direct access to Portfolio, GitHub (`@A6575`), LinkedIn, WhatsApp, and email.
- **Bilingual Support (`ES` / `EN`)**: Automatic browser language detection, manual switcher with `localStorage` persistence, and language-specific PDF CV download (`i18n.js`).
- **Light / Dark Theme**: Automatic system preference detection (`prefers-color-scheme`) and manual toggle with `localStorage` persistence (`theme.js`).
- **Save Contact (vCard)**: Dynamic client-side generation of an `Astrid_Alvarado.vcf` (vCard 3.0) file ready to import into mobile devices or address books.
- **QR Code Generator (`qr_generator/`)**: Python script to generate a QR code pointing to `https://a6575.github.io` in two formats:
  - **Vector SVG** (`qr_astrid_imprenta.svg`) using `segno`, ideal for print.
  - **High-resolution PNG (300 DPI)** (`qr_astrid_logo.png`) with rounded modules and centered logo using `qrcode` and `Pillow`.

## Project Structure

```text
.
├── index.html                  # Main digital card page
├── styles.css                  # Styles and light/dark theme variables
├── theme.js                    # Theme management and vCard (.vcf) generation
├── i18n.js                     # ES/EN translations and dynamic CV link
├── assets/
│   ├── logo.png                # Main logo / avatar
│   └── cv/
│       ├── cv-astrid-alvarado-es.pdf
│       └── cv-astrid-alvarado-en.pdf
├── qr_generator/
│   ├── generate_qr.py          # QR generator script (SVG and PNG)
│   ├── requirements.txt        # Python dependencies (qrcode, Pillow, segno)
│   └── output/                 # Generated QR files
├── LICENSE                     # MIT License
└── README.md
```

## Local Usage

### Website

This is a pure static site (HTML, CSS, and JavaScript with no build dependencies). You can open `index.html` directly in a browser or serve the folder with any local HTTP server:

```bash
python -m http.server 8000
```

### QR Code Generator

```bash
cd qr_generator
pip install -r requirements.txt
python generate_qr.py
```

Generated files are saved in `qr_generator/output/`.

## License

This project is licensed under the [MIT License](LICENSE).
