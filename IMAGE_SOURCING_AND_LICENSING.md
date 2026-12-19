# Image sourcing and licensing

Every product entry in `product_material_descriptions.csv` now has a populated image source, direct image URL, creator, licence, alt text and fit note. The site reads the CSV on a hosted web server; `catalogue-data.js` is a generated fallback for local previews that block `fetch()`.

## Use and presentation
The images are publicly accessible Wikimedia Commons files with per-file licences. The website hotlinks the unmodified photographs and links each one to its source/licence page. Attribution is repeated on product detail pages and in `image-credits.html`. The attribution register contains one record per unique image.

**Every image is labelled as a representative reference visual.** A broad family reference should not be presented as a specific lot photograph or as proof of exact polymer, resin code, grade, colour, contamination, food-contact status or current inventory. This matters especially for trade descriptions that can vary by supplier or region (for example, `LDPE Nylon`, `LDPE Logs`, `Diaper Rolls`, and OCC grade labels).

## Licence summary
- CC BY 2.0 / CC BY 3.0: attribution required; link the source and licence.
- CC BY-SA 3.0 / 4.0: attribution plus share-alike conditions apply to adaptations; no image adaptation is made here.
- CC0 1.0: public-domain dedication; attribution is included as a courtesy.
- Free Art License: retain its terms if copying, distributing, or modifying the file.
- U.S. federal government public-domain image: public domain in the United States; courtesy source credit is included.

The authoritative licence is the individual Commons file page linked in the CSV and on each product detail page. Re-check those pages before changing how an image is modified or distributed.

## Image attribution register
See `image_attribution_register.csv` and the public-facing `image-credits.html` page for source-level details. The register maps the same representative images to multiple related product rows where an exact open-licensed product photograph was not found.
