<?php
get_header();
$posts = get_posts(array('post_type' => 'post', 'post_status' => 'publish', 'numberposts' => 30, 'orderby' => 'date', 'order' => 'DESC'));
$lead = !empty($posts) ? $posts[0] : null;
$latest = array_slice($posts, 1, 5);
$categories = get_categories(array('hide_empty' => true));
function ibc_home_category_names($post_id) {
    $terms = get_the_category($post_id);
    if (empty($terms) || is_wp_error($terms)) return '';
    return implode(', ', wp_list_pluck($terms, 'name'));
}
?>
<main class="wrap" id="top">
<?php if ($lead) : ?>
<section class="hero">
  <div class="hero-grid">
    <div class="cover-carousel">
      <a class="cover-slide is-active" href="<?php echo esc_url(get_permalink($lead)); ?>">
        <?php if (has_post_thumbnail($lead)) echo get_the_post_thumbnail($lead, 'large', array('class' => 'cover-image', 'fetchpriority' => 'high')); ?>
        <div class="cover-slide-content">
          <span class="eyebrow"><?php echo esc_html(ibc_home_category_names($lead->ID)); ?></span>
          <h1><?php echo esc_html(get_the_title($lead)); ?></h1>
          <span class="text-link">Explore the story ↗</span>
        </div>
      </a>
    </div>
    <aside class="latest-panel">
      <div class="latest-head"><h2>Latest Stories</h2><span class="eyebrow">The Edit</span></div>
      <?php foreach ($latest as $post) : setup_postdata($post); ?>
      <a class="latest-item" href="<?php the_permalink(); ?>">
        <?php if (has_post_thumbnail()) the_post_thumbnail('thumbnail', array('loading' => 'lazy')); ?>
        <div><small><?php echo esc_html(ibc_home_category_names(get_the_ID())); ?></small><h3><?php the_title(); ?></h3><p><?php echo esc_html(get_the_date()); ?></p></div>
      </a>
      <?php endforeach; wp_reset_postdata(); ?>
    </aside>
  </div>
</section>
<?php endif; ?>
<section id="stories">
  <div class="rule-title"><h2>Discover the Latest</h2></div>
  <div class="story-grid">
  <?php foreach (array_slice($posts, 0, 6) as $post) : setup_postdata($post); ?>
    <a class="story" href="<?php the_permalink(); ?>">
      <div class="story-image-wrap"><?php if (has_post_thumbnail()) the_post_thumbnail('medium_large', array('class' => 'story-image', 'loading' => 'lazy')); ?></div>
      <small><?php echo esc_html(ibc_home_category_names(get_the_ID())); ?> · <?php echo esc_html(get_the_date()); ?></small>
      <h3><?php the_title(); ?></h3>
      <p><?php echo esc_html(ibc_belleza_luxe_excerpt(get_the_ID())); ?></p>
    </a>
  <?php endforeach; wp_reset_postdata(); ?>
  </div>
</section>
<?php foreach ($categories as $category) :
  $category_posts = get_posts(array('post_type' => 'post', 'post_status' => 'publish', 'category' => $category->term_id, 'numberposts' => 4, 'orderby' => 'date', 'order' => 'DESC'));
  if (!$category_posts) continue; ?>
<section class="category-section" id="c-<?php echo esc_attr(sanitize_title($category->name)); ?>">
  <div class="rule-title"><h2><?php echo esc_html($category->name); ?></h2></div>
  <div class="story-grid">
  <?php foreach ($category_posts as $post) : setup_postdata($post); ?>
    <a class="story" href="<?php the_permalink(); ?>">
      <div class="story-image-wrap"><?php if (has_post_thumbnail()) the_post_thumbnail('medium_large', array('class' => 'story-image', 'loading' => 'lazy')); ?></div>
      <small><?php echo esc_html(get_the_date()); ?></small>
      <h3><?php the_title(); ?></h3>
      <p><?php echo esc_html(ibc_belleza_luxe_excerpt(get_the_ID())); ?></p>
    </a>
  <?php endforeach; wp_reset_postdata(); ?>
  </div>
</section>
<?php endforeach; ?>
</main>
<?php get_footer(); ?>
