# IBC Belleza Luxé Content Importer

## Purpose
Imports the legacy `content/articles.json` dataset into WordPress without changing existing content.

## Install
1. Create a ZIP containing this plugin folder.
2. In WordPress Admin, open Plugins → Add New Plugin → Upload Plugin.
3. Activate **IBC Belleza Luxe Content Importer**.
4. Open Tools → IBC Content Importer.
5. Upload the repository's original `content/articles.json` file.

## Import behavior
- Imports published `post` records as WordPress posts and published `page` records as WordPress pages.
- Creates the four legacy categories and assigns post categories.
- Preserves article slug, HTML body, excerpt and publication date.
- Saves legacy image path, social cover paths, hashtags, read time and legacy record ID as post metadata.
- Does not download images yet; media migration is a separate step.
- Does not overwrite existing WordPress posts/pages. Records with an existing slug or imported legacy ID are skipped.
- Re-running the importer is safe: already-imported records are skipped.

## Important
Take a WordPress backup before importing. Keep the original website and Supabase project unchanged until migration testing is complete.
