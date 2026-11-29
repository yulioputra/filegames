# Gambar Karakter
Folder: `assets/characters/birds/` (15 burung) dan `assets/characters/pigs/` (17 babi), PNG transparan.

**Dipakai di game** (diatur di `js/sprites.js`):
| Burung | Gambar |
|---|---|
| Bobo | birds_09_red_bird_variant |
| Blitz | birds_03_blue_bird |
| Chuck | birds_02_yellow_bird |
| Bomb | birds_04_black_bird |
| Matilda | birds_08_white_bird_variant |
| Titan | birds_10_orange_bird |
| Frost | birds_12_ice_blue_bird |
| Phoenix | birds_14_fire_red_bird |

Babi: tampilan dipilih per dunia (dunia awal: babi polos/kacamata/kumis; tengah: helm/topi; akhir: baja/peti). Bos memakai strong_pig, boss_armored_pig, dan king_pig (dunia 10).

**Belum dipakai**: birds 01, 05, 06, 07, 11, 13, 15 dan beberapa babi (mis. 16 tnt_crate). Untuk mengganti gambar, edit tabel `BSP` dan `PT` di `js/sprites.js`.
Jika file gambar hilang, game otomatis kembali memakai gambar vektor bawaan.
