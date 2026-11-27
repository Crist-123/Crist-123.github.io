# Guanfeng Tang — personal homepage

A static academic homepage prepared for GitHub Pages. It works without a build step.

## Preview

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Run this command from the repository directory, then open http://127.0.0.1:8765. The page can also be opened directly from `index.html`.

## Edit

- `index.html`: biography, news, authors, publication order, venues, and links.
- `styles.css`: typography, colors, and responsive layouts.
- `script.js`: pause/play controls and reduced-motion support.
- `assets/`: portrait, publication figures, and five-second silent video loops.

The original user-provided media remains untouched in the parent directory.

## Media and content notes

- IGGLoop: source video 40.000–45.000 seconds, 960 × 540, 30 fps, no audio.
- HieraHMR: the screenshot shows approximately 35 seconds. The complete montage appears after the transition; the loop starts at 35.500 seconds and lasts exactly five seconds.
- TwInS: both original PNG figures are embedded, top to bottom, in one self-contained SVG. Diagram pixels and text are unchanged.
- OVOK uses the supplied title, `OVOK.png`, and author order: Cheng Dai, Renkai Luo, Guanfeng Tang, Siming Li, Hao Zhao. It is labeled `arXiv 2026`; the PDF and abstract links point to the supplied v1.
- IGGLoop's full title comes from the local `IGGLoop_CVPR_2027/main.tex`.
- The IGGLoop, HieraHMR, and TwInS venue labels follow the owner's requested `arXiv 2026`. An arXiv link is included only where its identifier is known.
- TASE 2025, TII 2026, and PR 2026 follow the owner's supplied publication information.

## GitHub Pages

The intended user-site repository is `Crist-123/Crist-123.github.io`. Place the contents of this directory at the repository root. In GitHub's Pages settings, select deployment from the `main` branch and the root directory. No build, package installation, or server is required.

After Pages is enabled, updates pushed to `main` are deployed automatically. The homepage address is https://crist-123.github.io/.

## IGGLoop project page

The `/IGGLoop/` route is deployed with this homepage so that the personal homepage's project link is available through its existing GitHub Pages deployment.

The project page is copied from `Crist-123/IGGLoop`, commit `6d94faaa949ece408274f4aa6ad5ff9dfd599e92`. Its original content, relative asset links, and videos are preserved. Only files needed by the webpage are included. After changing the project repository, refresh this published copy and push this repository's `main` branch.

## Sources checked

- Visual reference: https://rolpotamias.github.io/
- AIR's official name: https://air.tsinghua.edu.cn/gyair/AIRjj.htm
- Hao Zhao: https://sites.google.com/view/fromandto/home
- Rui Fan: https://www.ruirangerfan.com/
- ICRA 2026: https://2026.ieee-icra.org/
- OVOK: https://arxiv.org/abs/2611.32185v1
- TwInS: https://arxiv.org/abs/2602.13588
- TiCoSS: https://doi.org/10.1109/TASE.2025.3586286
- TII publication listing: https://mias.group/publications/
- BiAVIS: https://arxiv.org/abs/2609.32180
