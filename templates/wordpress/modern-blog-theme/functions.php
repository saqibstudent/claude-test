<?php
/**
 * Modern Blog Theme functions and definitions
 *
 * @package Modern_Blog_Theme
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly
}

/**
 * Sets up theme defaults and registers support for various WordPress features.
 */
function modern_blog_setup() {
    // Add default posts and comments RSS feed links to head.
    add_theme_support( 'automatic-feed-links' );

    // Let WordPress manage the document title.
    add_theme_support( 'title-tag' );

    // Enable support for Post Thumbnails on posts and pages.
    add_theme_support( 'post-thumbnails' );
    set_post_thumbnail_size( 1200, 630, true );

    // Register navigation menus.
    register_nav_menus(
        array(
            'primary' => esc_html__( 'Primary Menu', 'modern-blog' ),
            'footer'  => esc_html__( 'Footer Menu', 'modern-blog' ),
        )
    );

    // Switch default core markup to output valid HTML5.
    add_theme_support(
        'html5',
        array(
            'search-form',
            'comment-form',
            'comment-list',
            'gallery',
            'caption',
            'style',
            'script',
        )
    );

    // Add theme support for selective refresh for widgets.
    add_theme_support( 'customize-selective-refresh-widgets' );

    // Add support for Block Styles.
    add_theme_support( 'wp-block-styles' );

    // Add support for full and wide align images.
    add_theme_support( 'align-wide' );

    // Add support for editor styles.
    add_theme_support( 'editor-styles' );

    // Add custom editor font sizes.
    add_theme_support(
        'editor-font-sizes',
        array(
            array(
                'name' => esc_html__( 'Small', 'modern-blog' ),
                'size' => 14,
                'slug' => 'small',
            ),
            array(
                'name' => esc_html__( 'Normal', 'modern-blog' ),
                'size' => 18,
                'slug' => 'normal',
            ),
            array(
                'name' => esc_html__( 'Large', 'modern-blog' ),
                'size' => 24,
                'slug' => 'large',
            ),
        )
    );
}
add_action( 'after_setup_theme', 'modern_blog_setup' );

/**
 * Register widget area.
 */
function modern_blog_widgets_init() {
    register_sidebar(
        array(
            'name'          => esc_html__( 'Sidebar', 'modern-blog' ),
            'id'            => 'sidebar-1',
            'description'   => esc_html__( 'Add widgets here.', 'modern-blog' ),
            'before_widget' => '<section id="%1$s" class="widget %2$s">',
            'after_widget'  => '</section>',
            'before_title'  => '<h2 class="widget-title">',
            'after_title'   => '</h2>',
        )
    );
}
add_action( 'widgets_init', 'modern_blog_widgets_init' );

/**
 * Enqueue scripts and styles.
 */
function modern_blog_scripts() {
    wp_enqueue_style( 'modern-blog-style', get_stylesheet_uri(), array(), '1.2.0' );
    wp_enqueue_script( 'modern-blog-navigation', get_template_directory_uri() . '/js/navigation.js', array(), '1.2.0', true );

    if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
        wp_enqueue_script( 'comment-reply' );
    }
}
add_action( 'wp_enqueue_scripts', 'modern_blog_scripts' );
