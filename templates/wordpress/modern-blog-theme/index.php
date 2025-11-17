<?php
/**
 * The main template file
 *
 * @package Modern_Blog_Theme
 */

get_header(); ?>

<div class="container">
  <div class="content-area">
    <main id="main" class="site-main">

      <?php
      if ( have_posts() ) :

        while ( have_posts() ) :
          the_post();
          get_template_part( 'template-parts/content', get_post_type() );
        endwhile;

        the_posts_navigation();

      else :

        get_template_part( 'template-parts/content', 'none' );

      endif;
      ?>

    </main>

    <?php get_sidebar(); ?>
  </div>
</div>

<?php get_footer(); ?>
