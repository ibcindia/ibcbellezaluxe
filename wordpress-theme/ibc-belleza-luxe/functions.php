<?php
/**
 * IBC Belleza Luxé theme functions.
 */
if (!defined('ABSPATH')) { exit; }

function ibc_belleza_luxe_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script'));
    add_theme_support('custom-logo', array('height' => 120, 'width' => 420, 'flex-height' => true, 'flex-width' => true));
    register_nav_menus(array('primary' => __('Primary Navigation', 'ibc-belleza-luxe')));
}
add_action('after_setup_theme', 'ibc_belleza_luxe_setup');

function ibc_belleza_luxe_assets() {
    $uri = get_template_directory_uri();
    wp_enqueue_style('ibc-belleza-shell', $uri . '/assets/css/ibc-shell.css', array(), '1.0.0');
    wp_enqueue_style('ibc-belleza-home', $uri . '/assets/css/home.css', array('ibc-belleza-shell'), '1.0.0');
    wp_enqueue_style('ibc-belleza-fonts', 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700;800&display=swap', array(), null);
    wp_enqueue_script('ibc-belleza-theme', $uri . '/assets/js/theme.js', array(), '1.0.0', true);
}
add_action('wp_enqueue_scripts', 'ibc_belleza_luxe_assets');

function ibc_belleza_luxe_excerpt($post_id = 0) {
    $excerpt = get_the_excerpt($post_id);
    return wp_trim_words(wp_strip_all_tags($excerpt), 28, '…');
}
