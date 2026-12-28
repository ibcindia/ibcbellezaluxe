# IBC Belleza Luxé WordPress Content Importer

## What it does
- Adds **Tools → IBC Content Importer** in WordPress admin.
- Imports only published records with type `post` or `page`.
- Preserves titles, slugs, HTML body, excerpts, dates and post categories.
- Saves the old record ID, original image path, hashtags and social-cover paths as post metadata.
- Includes a preview-only mode.
- Skips existing records by WordPress slug or legacy record ID.
- Never updates or deletes existing WordPress posts/pages.

## Install and use
1. In WordPress Admin, open **Plugins → Add New → Upload Plugin**.
2. Upload a ZIP containing this plugin folder and activate it.
3. Open **Tools → IBC Content Importer**.
4. Upload the original repository file `content/articles.json`.
5. Keep **Preview only** checked and review the report.
6. Take a WordPress backup. Then run the import with Preview only unchecked.

## Image migration is separate
This importer records source paths such as `uploads/example.jpg`; it does not download images or assign featured images. The next stage is to inventory the repository image files, copy verified image files into the WordPress Media Library, and map each article's source image path to its WordPress attachment. This avoids accidentally replacing or duplicating the original image collection.

## Production safety
Test on the temporary GoDaddy WordPress URL. Do not point the production domain to WordPress until posts, pages, images, redirects, forms, gallery and admin workflows have been tested.
