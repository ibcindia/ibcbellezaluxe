<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#102c27">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<header id="ibc-site-header">
  <div class="ibc-mast">
    <a class="ibc-brand" href="<?php echo esc_url(home_url('/')); ?>" aria-label="IBC Belleza Luxé Home">IBC BELLEZA <span>LUXÉ</span></a>
    <p class="ibc-tag">Fashion · Beauty · Lifestyle · Culture · Entertainment</p>
  </div>
  <nav class="ibc-nav" aria-label="Main navigation">
    <a href="<?php echo esc_url(home_url('/')); ?>">Home</a>
    <a href="<?php echo esc_url(home_url('/#stories')); ?>">Latest</a>
    <a href="<?php echo esc_url(home_url('/cover-story/')); ?>">The Signature Story</a>
    <a href="<?php echo esc_url(home_url('/#c-super-kids')); ?>">Super Kids</a>
    <a href="<?php echo esc_url(home_url('/#c-beauty-pageant')); ?>">Beauty Pageant</a>
    <a href="<?php echo esc_url(home_url('/short-film-festival/')); ?>">Short Film Festival</a>
    <a href="<?php echo esc_url(home_url('/ibc-belleza-luxe-diva-2026/')); ?>">IBC Reality Show</a>
    <a href="<?php echo esc_url(home_url('/bharat-excellence-awards/')); ?>">Bharat Excellence Awards</a>
    <a href="<?php echo esc_url(home_url('/models/')); ?>">Models</a>
    <a href="<?php echo esc_url(home_url('/top-100-ranking/')); ?>">India’s Top 100</a>
    <a href="<?php echo esc_url(home_url('/team-rankings/')); ?>">Team Rankings</a>
  </nav>
</header>
