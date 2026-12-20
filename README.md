# scena-app

Platformă românească de mini-seriale cinematografice AI — **SCENA, povești fără limite**.

Site static (HTML/CSS/JavaScript, fără backend, deocamdată).

## Structură

| Fișier | Rol |
| --- | --- |
| `index.html` | Homepage: hero, catalog cu căutare și filtre, VIP, roata norocului (demo) |
| `data.js` | **Sursa unică de date**: catalogul serialelor și episoadele |
| `serial.html?id=<id>` | Pagina unui serial, cu lista de episoade |
| `watch.html?id=<id>&ep=<n>` | Playerul unui episod (demo, fără video încă) |
| `regatul.html`, `player.html` | Redirecturi vechi → noile pagini (linkurile existente rămân valabile) |
| `termeni.html`, `confidentialitate.html`, `contact.html` | Pagini legale/contact (versiuni preliminare) |
| `404.html`, `favicon.svg`, `robots.txt` | Pagina de eroare, favicon, reguli pentru motoarele de căutare |

## Cum adaugi un serial nou

1. Deschide `data.js` și adaugă o intrare în `SCENA_CATALOG` (copiază structura unui serial existent).
2. Alege un `id` unic, fără spații sau diacritice (ex. `noul-serial`) — el apare în URL.
3. `poster` poate fi URL-ul unei imagini sau `null`; dacă e `null`, se folosește `gradient`.
4. Episoadele sunt perechi `[titlu, descriere]`.

Nu trebuie modificate celelalte pagini: catalogul, pagina serialului și playerul citesc toate din `data.js`.

## Stadiu

- ✅ Catalog, căutare, filtre, pagini de serial/episod, design responsive
- 🚧 Videoclipuri reale (playerul e demonstrativ)
- 🚧 Conturi, VIP/plăți, roata norocului cu premii reale

## Publicare

Fișierele pot fi publicate ca site static (ex. GitHub Pages: Settings → Pages → Deploy from branch `main`, folder `/ (root)`).
