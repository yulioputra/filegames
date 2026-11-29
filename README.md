# BIRD SLING ADVENTURE
Game ketapel burung (HTML5 Canvas + JavaScript + Matter.js). Mode Belajar (perkalian, tambah/kurang, kosakata Inggris), 100 level + Endless, 8 burung berskill, TNT, bos, musik per dunia.
## Menjalankan
Buka `index.html` (perlu internet untuk Matter.js dari CDN), atau `python3 tools/serve.py` lalu buka http://localhost:8000
## Struktur
```
index.html
css/     style.css, animations.css
js/      config (data), state (save), fx (efek visual), audio (musik+sfx), ui (menu/karakter/toko), level, physics (skill/skor), input, render, main
assets/characters/   gambar burung (birds/) dan babi (pigs/), lihat docs/CHARACTERS.md
assets/audio/music/   13 lagu loop (menu, 10 dunia, boss, ending)
assets/audio/sfx/     10 efek suara
docs/    ANIMATIONS.md, ROADMAP.md      tools/serve.py
```
Karakter: menu Karakter. Di dalam level, ketuk burung di antrean bawah untuk menukar burung aktif. Esc=jeda, R=ulang, M=suara.

Mode edukasi: lihat docs/EDUKASI.md
