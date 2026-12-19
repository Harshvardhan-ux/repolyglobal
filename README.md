# RePoly Global website

## Folder contents
- `index.html` — homepage and featured catalogue section
- `products.html` — searchable 55-product catalogue
- `product_material_descriptions.csv` — the catalogue data source, including a complete image URL, source page, creator and licence for every product
- `image_attribution_register.csv` — one attribution record per unique Wikimedia Commons image
- `catalogue.js` — loads the CSV on a hosted website and renders all 55 product cards on both the homepage and catalogue page
- `catalogue-data.js` — fallback data generated from the CSV for local `file://` previews
- `image-credits.html` — public-facing image-credit page
- Individual HTML files — 55 product details pages

## Preview locally
From this folder run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. The site can also use the bundled fallback when opened directly as a file, but a local server is recommended for CSV fetching.

## Publishing
Upload the **entire contents** of this folder, preserving the `assets` folder and all CSV/JS/HTML files. Do not upload only `index.html`. Ensure `product_material_descriptions.csv` remains in the same folder as `index.html` and `catalogue.js`.

## Images
All 55 product records now have an image URL, alt text, source page, creator and licence in the CSV. The 55 product records use 18 distinct open-licensed representative image files from Wikimedia Commons; related product types may share a suitable material-family image. These are not photographs of RePoly Global inventory or confirmation of a specific lot. Images are loaded from the CSV on hosted sites, and local category images are used automatically if an external image fails. Retain `image-credits.html` and `image_attribution_register.csv` when publishing.

## Important pre-launch checks
- Confirm the business email address and phone details are active.
- Verify the displayed warehouse / registered business address and remove it if it is not a public business address.
- Confirm that all product descriptions, permitted recovery routes and claims are commercially accurate for actual lots.
- Replace representative visuals with supplier-owned photographs for exact inventory when available.
- Do not describe listings as live stock unless a current inventory process is connected.
