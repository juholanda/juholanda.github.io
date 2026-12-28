# Julianne Holanda, portfolio

Live site: [English](https://juholanda.github.io/en/) · [Português](https://juholanda.github.io/pt/)

Portfolio of a Senior UX/UI Designer for digital products and design systems. It has five UX/UI case studies, each with its own page, plus work experience and logo projects.

## How it is built

The site is a single static page per language, with no framework and no dependencies. Claude Code wrote the code.

| Path | What it holds |
|---|---|
| `fonte/src/index.html` | Page structure, with Portuguese as text and English in `data-en` |
| `fonte/src/style.css` | Design tokens (type scale, spacing, radius, motion, surfaces) and components |
| `fonte/src/dados.js` | Case study content in both languages |
| `fonte/src/app.js` | Navigation, language switch, page transitions and motion |
| `fonte/src/ds.js`, `ds.css` | Interactive design system section of the ÚNIKA case |
| `fonte/monta.py` | Joins the source files into the published pages |
| `fonte/mapa.py` | Writes the sitemap |
| `fonte/desvio.py` | Writes the redirects for pages that were removed |
| `index.html` | Published page that follows the browser language |
| `en/`, `pt/` | Published pages with a fixed language, one folder per project |

The published pages are generated, so edit the source instead.

To rebuild them:

```bash
cd fonte
PUB=1 OUT=../index.html python3 monta.py
PUB=1 EN=1 OUT=../en/index.html python3 monta.py
PUB=1 PT=1 OUT=../pt/index.html python3 monta.py
for k in unika naveg fbonline fbapp designsystems cientista advogados; do
  PUB=1 PT=1 CASO=$k OUT=../pt/$k/index.html python3 monta.py
  PUB=1 EN=1 CASO=$k OUT=../en/$k/index.html python3 monta.py
done
```

## Accessibility

- Keyboard navigation with visible focus and a skip link
- `prefers-reduced-motion` turns off the transitions, the 3D opening and the moving light
- Text contrast measured against the moving background, with WCAG 2.2 AA as the target

The project screens and the case study content belong to their owners and are shown here as portfolio work.
