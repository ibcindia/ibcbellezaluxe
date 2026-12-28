<?php
/**
 * Plugin Name: IBC Belleza Luxe Content Importer
 * Description: Safely imports legacy IBC Belleza Luxe posts, pages and categories from content/articles.json.
 * Version: 1.0.0
 * Author: International Broadcasting Corporation
 */
if (!defined('ABSPATH')) { exit; }

add_action('admin_menu', function () {
    add_management_page(
        'IBC Content Importer',
        'IBC Content Importer',
        'manage_options',
        'ibc-content-importer',
        'ibc_content_importer_page'
    );
});

function ibc_content_importer_page() {
    if (!current_user_can('manage_options')) { return; }
    $result = null;

    if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['ibc_import_submit'])) {
        check_admin_referer('ibc_content_import');
        if (empty($_FILES['ibc_json']['tmp_name']) || !is_uploaded_file($_FILES['ibc_json']['tmp_name'])) {
            $result = new WP_Error('missing_file', 'Please choose the original articles.json file.');
        } else {
            $raw = file_get_contents($_FILES['ibc_json']['tmp_name']);
            $records = json_decode($raw, true);
            if (!is_array($records) || json_last_error() !== JSON_ERROR_NONE) {
                $result = new WP_Error('invalid_json', 'The selected file is not valid JSON.');
            } else {
                $result = ibc_content_import_records($records);
            }
        }
    }
    ?>
    <div class="wrap">
      <h1>IBC Belleza Luxé — Content Importer</h1>
      <p>Upload the original <code>content/articles.json</code> file from the IBC Belleza Luxé GitHub repository. This importer creates WordPress posts and pages, preserves slugs and publication dates, and stores legacy image paths for a separate media migration.</p>
      <p><strong>Safety:</strong> Existing WordPress content is never overwritten. Records already imported by this tool are skipped on later runs.</p>
      <?php if (is_wp_error($result)) : ?>
        <div class="notice notice-error"><p><?php echo esc_html($result->get_error_message()); ?></p></div>
      <?php elseif (is_array($result)) : ?>
        <div class="notice notice-success"><p>
          Import complete. Categories created: <?php echo esc_html($result['categories']); ?>.
          Posts created: <?php echo esc_html($result['posts']); ?>.
          Pages created: <?php echo esc_html($result['pages']); ?>.
          Skipped: <?php echo esc_html($result['skipped']); ?>.
          Errors: <?php echo esc_html($result['errors']); ?>.
        </p></div>
        <?php if (!empty($result['messages'])) : ?><ul><?php foreach ($result['messages'] as $message) : ?><li><?php echo esc_html($message); ?></li><?php endforeach; ?></ul><?php endif; ?>
      <?php endif; ?>
      <form method="post" enctype="multipart/form-data">
        <?php wp_nonce_field('ibc_content_import'); ?>
        <input type="hidden" name="ibc_import_submit" value="1">
        <p><input type="file" name="ibc_json" accept=".json,application/json" required></p>
        <?php submit_button('Import IBC Content'); ?>
      </form>
    </div>
    <?php
}

function ibc_content_import_records($records) {
    $stats = array('categories' => 0, 'posts' => 0, 'pages' => 0, 'skipped' => 0, 'errors' => 0, 'messages' => array());

    // Create the legacy category list first so post assignments are available.
    foreach ($records as $record) {
        if (($record['type'] ?? '') !== 'category' || empty($record['name'])) { continue; }
        $name = sanitize_text_field($record['name']);
        $term = term_exists($name, 'category');
        if (!$term) {
            $created = wp_insert_term($name, 'category');
            if (is_wp_error($created)) {
                $stats['errors']++;
                $stats['messages'][] = 'Category "' . $name . '": ' . $created->get_error_message();
            } else {
                $stats['categories']++;
            }
        }
    }

    foreach ($records as $record) {
        $type = $record['type'] ?? '';
        if (!in_array($type, array('post', 'page'), true) || ($record['status'] ?? '') !== 'published') {
            $stats['skipped']++;
            continue;
        }
        $legacy_id = sanitize_text_field($record['id'] ?? '');
        $slug = sanitize_title($record['slug'] ?? '');
        $title = sanitize_text_field($record['title'] ?? '');
        if (!$legacy_id || !$slug || !$title) {
            $stats['errors']++;
            $stats['messages'][] = 'Skipped a record with a missing ID, slug or title.';
            continue;
        }

        $already = get_posts(array(
            'post_type' => array('post', 'page'),
            'post_status' => 'any',
            'meta_key' => '_ibc_legacy_id',
            'meta_value' => $legacy_id,
            'numberposts' => 1,
            'fields' => 'ids'
        ));
        if ($already || get_page_by_path($slug, OBJECT, $type)) {
            $stats['skipped']++;
            continue;
        }

        $timestamp = !empty($record['date']) ? strtotime($record['date']) : false;
        $date_gmt = $timestamp ? gmdate('Y-m-d H:i:s', $timestamp) : current_time('mysql', true);
        $date_local = get_date_from_gmt($date_gmt);
        $postarr = array(
            'post_type' => $type,
            'post_status' => 'publish',
            'post_title' => $title,
            'post_name' => $slug,
            'post_content' => wp_kses_post($record['body'] ?? ''),
            'post_excerpt' => sanitize_textarea_field($record['excerpt'] ?? ''),
            'post_date' => $date_local,
            'post_date_gmt' => $date_gmt,
            'comment_status' => 'closed',
            'ping_status' => 'closed'
        );
        if ($type === 'post') {
            $names = $record['categories'] ?? array();
            if (empty($names) && !empty($record['category'])) { $names = array($record['category']); }
            $term_ids = array();
            foreach ((array) $names as $name) {
                $term = term_exists(sanitize_text_field($name), 'category');
                if (!$term) { $term = wp_insert_term(sanitize_text_field($name), 'category'); }
                if (!is_wp_error($term)) { $term_ids[] = (int) (is_array($term) ? $term['term_id'] : $term); }
            }
            if ($term_ids) { $postarr['post_category'] = array_values(array_unique($term_ids)); }
        }

        $post_id = wp_insert_post(wp_slash($postarr), true);
        if (is_wp_error($post_id)) {
            $stats['errors']++;
            $stats['messages'][] = $title . ': ' . $post_id->get_error_message();
            continue;
        }
        update_post_meta($post_id, '_ibc_legacy_id', $legacy_id);
        update_post_meta($post_id, '_ibc_legacy_image_path', sanitize_text_field($record['image'] ?? ''));
        update_post_meta($post_id, '_ibc_legacy_social_covers', wp_json_encode($record['socialCovers'] ?? array()));
        update_post_meta($post_id, '_ibc_legacy_hashtags', wp_json_encode($record['hashtags'] ?? array()));
        update_post_meta($post_id, '_ibc_legacy_updated_at', sanitize_text_field($record['updatedAt'] ?? ''));
        update_post_meta($post_id, '_ibc_legacy_read_time', sanitize_text_field($record['readTime'] ?? ''));
        $stats[$type === 'post' ? 'posts' : 'pages']++;
    }
    return $stats;
}
