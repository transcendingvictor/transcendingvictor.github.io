"""Páginas de lectura para los PDF de la web (3-dic-2026).

Cada PDF de resources/pdf/ tiene su página en documentos/<slug>.html: se ve en el navegador
(páginas pasadas a imagen, así funciona igual en el móvil y en cualquier panel) y arriba hay un botón
para descargar el PDF. Los enlaces de la web apuntan a esa página, nunca al PDF directamente.

Uso: python tools/generar_documentos.py            (rehace todo)
     python tools/generar_documentos.py cv         (solo uno)
Necesita pdftoppm (MiKTeX o poppler).
Para añadir un PDF: copiarlo en resources/pdf/ y añadir una línea a DOCS.
"""
import html
import shutil
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PDF = RAIZ / "resources" / "pdf"
IMG = RAIZ / "resources" / "img" / "documentos"
OUT = RAIZ / "documentos"
ANCHO = 900  # px de cada página
MAX_PAGINAS = 40

# slug, archivo en resources/pdf, título, de dónde viene (para el enlace «volver»)
DOCS = [
    ("cv", "CV Víctor Abia Alonso.pdf", "CV", "index.html"),
    ("value-pluralism-slides", "Computational ethics and value pluralism (slides).pdf", "Computational ethics and value pluralism · slides", "talks.html"),
    ("value-pluralism-abstract", "Computational ethics and value pluralism (extended abstract).pdf", "Computational ethics and value pluralism · extended abstract", "talks.html"),
    ("finding-our-moral-values", "FindingOurMoralValues.pdf", "Finding our moral values", "publications.html"),
    ("ai-safety-hub-labs", "AI Safety Hub Labs paper.pdf", "AI Safety Hub Labs paper", "publications.html"),
    ("masters-dissertation", "Master's_dissertation.pdf", "Master's dissertation", "projects.html"),
    ("dl4images-coursework", "DL4Images_coursework.pdf", "Deep Learning for Images · coursework", "projects.html"),
    ("rl-coursework", "RL_coursework.pdf", "Reinforcement Learning · coursework", "projects.html"),
    ("common-app-essay-2020", "common-app-essay-2020.pdf", "Common App essay (2020)", "self.html"),
    ("monografia-nozick-2020", "monografia-nozick-2020.pdf", "Monografía de filosofía: Nozick (2020)", "spectator.html"),
]

PLANTILLA = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo} | Víctor Abia Alonso</title>
<link href="https://fonts.googleapis.com/css2?family=Aleo:wght@400;700&display=swap" rel="stylesheet">
<style>
*{{box-sizing:border-box}}
body{{margin:0;background:#e9ece6;color:#1c1c1c;font:16px/1.5 Aleo,Georgia,serif}}
header{{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:center;justify-content:space-between;padding:.7rem max(16px,4vw);background:#f1fcee;border-bottom:2px solid #c9bde0}}
header h1{{font-size:clamp(1rem,3.5vw,1.25rem);margin:0;min-width:0;flex:1 1 16rem}}
.acciones{{display:flex;gap:.5rem;flex-wrap:wrap}}
.acciones a{{text-decoration:none;border-radius:999px;padding:.45rem 1rem;font-weight:700;white-space:nowrap}}
.volver{{color:#6b5a8a;border:2px solid #c9bde0;background:#fff}}
.bajar{{color:#fff;background:#7a4fb5;border:2px solid #7a4fb5}}
.bajar:hover{{background:#5f3a96}}
main{{max-width:900px;margin:0 auto;padding:1.2rem max(10px,3vw) 3rem;display:grid;gap:1rem}}
main img{{display:block;width:100%;height:auto;background:#fff;border-radius:4px;box-shadow:0 2px 10px rgba(0,0,0,.12)}}
.nota{{text-align:center;color:#666;font-size:.9rem}}
</style>
</head>
<body>
<header>
  <h1>{titulo}</h1>
  <div class="acciones">
    <a class="volver" href="../{volver}">← Back</a>
    <a class="bajar" href="../resources/pdf/{pdf_url}" download>Download PDF</a>
  </div>
</header>
<main>
{paginas}
{nota}
</main>
</body>
</html>
"""


def rehacer(slug, archivo, titulo, volver):
    pdf = PDF / archivo
    if not pdf.exists():
        print(f"FALTA {archivo}")
        return
    dest = IMG / slug
    shutil.rmtree(dest, ignore_errors=True)
    dest.mkdir(parents=True)
    subprocess.run(["pdftoppm", "-jpeg", "-jpegopt", "quality=68", "-scale-to-x", str(ANCHO), "-scale-to-y", "-1",
                    "-l", str(MAX_PAGINAS), str(pdf), str(dest / "p")], check=True)
    imgs = sorted(dest.glob("p-*.jpg"))
    for i, f in enumerate(imgs, 1):  # nombres estables: 01.jpg, 02.jpg…
        f.rename(dest / f"{i:02d}.jpg")
    total = int(next(l.split()[-1] for l in subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout.splitlines() if l.startswith("Pages")))
    paginas = "\n".join(
        f'<img src="../resources/img/documentos/{slug}/{i:02d}.jpg" alt="Page {i}" loading="{"eager" if i <= 2 else "lazy"}">'
        for i in range(1, len(imgs) + 1))
    nota = f'<p class="nota">Showing the first {len(imgs)} of {total} pages. Download the PDF to read the rest.</p>' if total > len(imgs) else ""
    from urllib.parse import quote
    OUT.mkdir(exist_ok=True)
    (OUT / f"{slug}.html").write_text(PLANTILLA.format(
        titulo=html.escape(titulo), volver=volver, pdf_url=quote(archivo), paginas=paginas, nota=nota), encoding="utf-8")
    print(f"{slug}: {len(imgs)}/{total} páginas")


if __name__ == "__main__":
    pedidos = set(sys.argv[1:])
    for d in DOCS:
        if not pedidos or d[0] in pedidos:
            rehacer(*d)
