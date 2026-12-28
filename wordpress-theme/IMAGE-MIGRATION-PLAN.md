# IBC Belleza Luxé — WordPress Image Migration Plan

## Current position
The legacy site keeps article image references in `content/articles.json`, for example `uploads/filename.jpg`. The content importer stores that exact relative source path in the WordPress post meta key `_ibc_source_image_path`. It does not download images or change the old website.

## Safe migration sequence
1. Keep the existing live website and its image files unchanged.
2. Make a fresh backup of the temporary WordPress site before importing content.
3. Import the JSON records using the IBC Content Importer in preview mode first, then perform the import.
4. Inventory the local image folders on the computer. Preserve original filenames and folder structure while preparing the image archive.
5. Upload images into WordPress Media Library in manageable batches, checking GoDaddy upload-size limits. Do not upload social-cover variants as article featured images.
6. Match each post's `_ibc_source_image_path` by filename to the uploaded Media Library attachment. Set the matching image as the featured image.
7. Verify a sample of article pages, homepage cards, image dimensions, alt text, and mobile loading.
8. Keep the original image archive and GitHub repository unchanged until the new site has passed testing.

## Matching rules
- Use the source filename as the primary match key; do not rely on article title matching.
- If two files share the same basename, stop and resolve the collision using their original relative paths.
- Do not silently substitute a social-cover portrait, square or story image for the main article image.
- Keep unmatched images in the Media Library without assigning them automatically; report them for manual review.
- Preserve the original source path in post meta so the migration can be audited or repeated.

## Not yet performed
No image files have been copied to GoDaddy, no Media Library attachments have been created, and no featured images have been assigned. This is intentional: image migration should happen only after the content import is checked on the temporary site.
