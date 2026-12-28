<?php
/**
 * Plugin Name: IBC Belleza Luxe Content Importer
 * Description: Safely imports published posts and pages from the IBC Belleza Luxe articles.json export. Existing content is never overwritten.
 * Version: 1.0.0
 * Author: International Broadcasting Corporation
 */
if (!defined('ABSPATH')) { exit; }

add_action('admin_menu', function () {
    add_management_page('IBC Content Importer', 'IBC Content Importer', 'manage_options', 'ibc-content-importer', 'ibc_content_importer_screen');
});

function ibc_content_importer_screen() {
    if (!current_user_can('manage_options')) { wp_die(esc_html__('You do not have permission to access this page.', 'ibc-importer')); }
    $message = '';
    $details = array();
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['ibc_import_submit'])) {
        check_admin_referer('ibc_content_import', 'ibc_import_nonce');
        if (empty($_FILES['ibc_json_file']['tmp_name'])) {
            $message = 'Please choose the articles.json file first.';
        } else {
            $file = $_FILES['ibc_json_file'];
            if (strtolower(pathinfo($file['name'], PATHINFO_EXTENSION)) !== 'json' || !is_uploaded_file($file['tmp_name'])) {
                $message = 'Only a valid .json file can be uploaded.';
            } else {
                $records = json_decode(file_get_contents($file['tmp_name']), true);
                if (!is_array($records) || json_last_error() !== JSON_ERROR_NONE) {
                    $message = 'The JSON file could not be read. Please use the original content/articles.json file.';
                } else {
                    $dry_run = !empty($_POST['ibc_dry_run']);
                    $details = ibc_import_records($records, $dry_run);
                    $message = $dry_run ? 'Preview complete. No WordPress content was changed.' : 'Import finished. Existing posts and pages were left untouched.';
                }
            }
        }
    }
    ?>
    <div class="wrap">
        <h1>IBC Belleza Luxé — Content Importer</h1>
        <p>Upload the original <code>content/articles.json</code> export from the IBC Belleza Luxé GitHub repository.</p>
        <div class="notice notice-warning inline"><p><strong>Safety:</strong> This importer creates only published records that do not already exist. It does not delete or overwrite existing WordPress content. Images are recorded as source paths but are not downloaded in this stage.</p></div>
        <?php if ($message) : ?><div class="notice notice-info inline"><p><?php echo esc_html($message); ?></p></div><?php endif; ?>
        <?php if ($details) : ?>
            <h2>Import report</h2><ul>
                <li>Published posts found: <strong><?php echo esc_html($details['posts_found']); ?></strong></li>
                <li>Published pages found: <strong><?php echo esc_html($details['pages_found']); ?></strong></li>
                <li>Categories found: <strong><?php echo esc_html($details['categories']); ?></strong></li>
                <li>New posts/pages created or previewed: <strong><?php echo esc_html($details['created']); ?></strong></li>
                <li>Skipped because they already exist or lack a title: <strong><?php echo esc_html($details['skipped']); ?></strong></li>
                <li>Errors: <strong><?php echo esc_html($details['errors']); ?></strong></li>
            </ul>
        <?php endif; ?>
        <form method="post" enctype="multipart/form-data">
            <?php wp_nonce_field('ibc_content_import', 'ibc_import_nonce'); ?>
            <table class="form-table"><tr><th scope="row"><label for="ibc_json_file">JSON export file</label></th><td><input type="file" id="ibc_json_file" name="ibc_json_file" accept=".json,application/json" required></td></tr>
            <tr><th scope="row">Mode</th><td><label><input type="checkbox" name="ibc_dry_run" value="1" checked> Preview only (recommended first)</label><p class="description">Untick only after checking the preview report and taking a backup.</p></td></tr></table>
            <?php submit_button('Check / Import Content', 'primary', 'ibc_import_submit'); ?>
        </form>
    </div>
    <?php
}

function ibc_import_records($records, $dry_run = true) {
    $report = array('posts_found'=>0, 'pages_found'=>0, 'categories'=>0, 'created'=>0, 'skipped'=>0, 'errors'=>0);
    foreach ($records as $record) {
        if (!is_array($record) || ($record['type'] ?? '') !== 'category' || ($record['status'] ?? '') !== 'published') { continue; }
        $name = sanitize_text_field($record['name'] ?? $record['title'] ?? '');
        if ($name === '') { continue; }
        $report['categories']++;
        if (!$dry_run && !term_exists($name, 'category')) {
            $result = wp_insert_term($name, 'category');
            if (is_wp_error($result)) { $report['errors']++; }
        }
    }
    foreach ($records as $record) {
        if (!is_array($record) || ($record['status'] ?? '') !== 'published') { continue; }
        $type = $record['type'] ?? '';
        if (!in_array($type, array('post','page'), true)) { continue; }
        if ($type === 'post') { $report['posts_found']++; } else { $report['pages_found']++; }
        $title = sanitize_text_field($record['title'] ?? '');
        if ($title === '') { $report['skipped']++; continue; }
        $slug = sanitize_title($record['slug'] ?? $title);
        if ($slug === '') { $report['skipped']++; continue; }
        $legacy_id = sanitize_text_field($record['id'] ?? '');
        $existing = get_page_by_path($slug, OBJECT, $type);
        $legacy_match = $legacy_id ? get_posts(array('post_type'=>$type, 'post_status'=>array('publish','draft','pending','private','future'), 'meta_key'=>'_ibc_legacy_id', 'meta_value'=>$legacy_id, 'numberposts'=>1, 'fields'=>'ids')) : array();
        if ($existing || $legacy_match) { $report['skipped']++; continue; }

        $date = $record['date'] ?? '';
        $timestamp = $date ? strtotime($date) : false;
        $date_gmt = $timestamp ? gmdate('Y-m-d H:i:s', $timestamp) : current_time('mysql', true);
        $postarr = array(
            'post_type'=>$type, 'post_status'=>'publish', 'post_title'=>$title, 'post_name'=>$slug,
            'post_content'=>wp_kses_post($record['body'] ?? ''),
            'post_excerpt'=>sanitize_textarea_field($record['excerpt'] ?? ''),
            'post_date_gmt'=>$date_gmt, 'post_date'=>get_date_from_gmt($date_gmt)
        );

        if ($type === 'post') {
            $names = (!empty($record['categories']) && is_array($record['categories'])) ? $record['categories'] : (!empty($record['category']) ? array($record['category']) : array());
            $ids = array();
            foreach ($names as $name) {
                $name = sanitize_text_field($name);
                if (!$name) { continue; }
                $term = term_exists($name, 'category');
                if (!$term && !$dry_run) { $term = wp_insert_term($name, 'category'); }
                if (is_wp_error($term)) { $report['errors']++; continue; }
                if (is_array($term) && isset($term['term_id'])) { $ids[] = (int)$term['term_id']; }
                elseif (is_int($term)) { $ids[] = $term; }
            }
            if ($ids) { $postarr['post_category'] = array_values(array_unique($ids)); }
        }
        if ($dry_run) { $report['created']++; continue; }
        $post_id = wp_insert_post(wp_slash($postarr), true);
        if (is_wp_error($post_id)) { $report['errors']++; continue; }
        if ($legacy_id) { update_post_meta($post_id, '_ibc_legacy_id', $legacy_id); }
        update_post_meta($post_id, '_ibc_source_image_path', sanitize_text_field($record['image'] ?? ''));
        update_post_meta($post_id, '_ibc_legacy_format', sanitize_text_field($record['format'] ?? 'html'));
        if (!empty($record['hashtags']) && is_array($record['hashtags'])) { update_post_meta($post_id, '_ibc_legacy_hashtags', array_map('sanitize_text_field', $record['hashtags'])); }
        if (!empty($record['socialCovers']) && is_array($record['socialCovers'])) { update_post_meta($post_id, '_ibc_legacy_social_covers', array_map('sanitize_text_field', $record['socialCovers'])); }
        $report['created']++;
    }
    return $report;
}
