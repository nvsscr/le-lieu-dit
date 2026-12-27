# Le Lieu Dit: demo website

Plain HTML, CSS and JavaScript. No build step, cookies or tracking.

| File | What it holds |
|---|---|
| `menu.json` | Dishes and prices, in French and English |
| `images/` | Photos, supplied by the restaurant |
| `index.html` | Page structure and French texts |
| `script.js` | English texts, at the top of the file |
| `style.css` | Design. The colours are at the top |

## See it on your computer

Double-clicking `index.html` is not enough: browsers block `menu.json` when a page is opened that way. In this folder, run:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000. To see it on your phone, connect it to the same Wi-Fi and open `http://YOUR-PC-IP:8000` (run `ipconfig` and look for "IPv4 Address"). Windows may ask you to allow Python through the firewall.

## Edit the menu

Open `menu.json` in any text editor. One dish looks like this:

```json
{ "fr": "Filet de turbot", "en": "Turbot fillet", "fr_detail": "mousseline de chou-fleur", "en_detail": "cauliflower mousseline", "prix": "28 €" }
```

- Change the text between the quotes. `fr_detail` and `en_detail` are optional. If `en` is missing, the French name is shown.
- To add a dish, copy a line. Put a comma between dishes, but none after the last one in a list.
- In `formule`, each course has one shared price (`"prix"`), and `supplement_soir` is what is added at dinner. In `suggestions`, each dish has its own `"prix"`.
- Set `"exemple": true` to show an "Exemple de carte" label when testing with fake dishes.
- If the menu stops showing, a comma or quote is probably missing. Paste the file into https://jsonlint.com to find it.

## Add photos

Replace the files in `images/`, keeping exactly the same names. Photos are cropped automatically, so keep the subject near the centre.

| File | Shape | Size |
|---|---|---|
| `hero.jpg` | portrait, subject in the centre (wide screens show only a horizontal band) | 1440 × 1784 |
| `terrasse.jpg` | portrait 4:5 | 1080 × 1350 |
| `partage.jpg` | landscape, shown when the link is shared in a message | 1200 × 630 |
| `salle.jpg`, `plat-1.jpg`, `plat-3.jpg`, `chef.jpg` | portrait 4:5 | 1000 × 1250 |
| `plat-2.jpg` | portrait 4:5, cropped to 4:3 on phones | 1200 × 1500 |
| `facade.jpg` | landscape 4:3 | 1080 × 810 |

- Aim for under 400 KB each. https://squoosh.app compresses them in the browser.
- Update the descriptions for blind visitors: the `alt="..."` texts in `index.html`, and the `alt...` lines in `script.js`.
- Only use photos you or the restaurant have the rights to.

## Put it online

Any static host works, since these are only files. The quickest way for a demo:

1. Go to https://app.netlify.com/drop
2. Drag in the whole folder.
3. Open the link you get on your phone.

For the restaurant's own domain, upload the same files to the host's web folder (often `www` or `public_html`), or connect the domain in Netlify.

## From demo to official site

Search for `DEMO` in `index.html`. Each comment marks the single line below it to delete:

1. the `noindex` line, which hides the site from Google
2. the "Maquette de démonstration" banner
3. "Nom du chef à confirmer"
4. "Horaires à confirmer"

Then update the `og:` lines (title, description and the two addresses), and complete the mentions légales, in `index.html` (French) and `script.js` (English).

Once the hours are confirmed, add them to the structured data in `index.html`, after `"telephone"`:

```json
"openingHours": ["Mo-Th 12:00-14:00", "Mo-Th 19:00-22:00", "Fr-Sa 12:00-14:00", "Fr-Sa 19:00-23:00"],
```

## Fonts

Rosarivo and Ysabeau Office, both under the SIL Open Font License (texts in `fonts/`). They are served from this folder, so visitors make no request to Google.
