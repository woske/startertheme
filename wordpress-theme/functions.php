<?php
/**
 * Agency Starter Theme functions and definitions
 *
 * @package Agency_Starter
 * @since 1.0.0
 */

if ( ! defined( 'AGENCY_STARTER_VERSION' ) ) {
    define( 'AGENCY_STARTER_VERSION', '1.0.0' );
}

/**
 * Theme Setup
 */
function agency_starter_setup() {
    // Add support for block styles
    add_theme_support( 'wp-block-styles' );

    // Add support for responsive embedded content
    add_theme_support( 'responsive-embeds' );

    // Add support for editor styles
    add_theme_support( 'editor-styles' );

    // Add support for custom logo
    add_theme_support( 'custom-logo', array(
        'height'      => 80,
        'width'       => 200,
        'flex-width'  => true,
        'flex-height' => true,
    ) );

    // Add support for post thumbnails
    add_theme_support( 'post-thumbnails' );

    // Register navigation menus
    register_nav_menus( array(
        'primary'   => esc_html__( 'Primary Menu', 'agency-starter' ),
        'footer'    => esc_html__( 'Footer Menu', 'agency-starter' ),
    ) );

    // Add excerpt support for pages
    add_post_type_support( 'page', 'excerpt' );
}
add_action( 'after_setup_theme', 'agency_starter_setup' );

/**
 * Enqueue theme styles and scripts
 */
function agency_starter_enqueue_assets() {
    // Enqueue Google Fonts
    wp_enqueue_style(
        'agency-starter-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
        array(),
        null
    );

    // Enqueue main stylesheet
    wp_enqueue_style(
        'agency-starter-style',
        get_template_directory_uri() . '/assets/css/main.css',
        array( 'agency-starter-fonts' ),
        AGENCY_STARTER_VERSION
    );

    // Enqueue block styles
    wp_enqueue_style(
        'agency-starter-blocks',
        get_template_directory_uri() . '/assets/css/blocks.css',
        array( 'agency-starter-style' ),
        AGENCY_STARTER_VERSION
    );
}
add_action( 'wp_enqueue_scripts', 'agency_starter_enqueue_assets' );

/**
 * Enqueue editor assets
 */
function agency_starter_enqueue_editor_assets() {
    wp_enqueue_style(
        'agency-starter-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
        array(),
        null
    );

    wp_enqueue_style(
        'agency-starter-editor',
        get_template_directory_uri() . '/assets/css/editor.css',
        array( 'agency-starter-fonts' ),
        AGENCY_STARTER_VERSION
    );
}
add_action( 'enqueue_block_editor_assets', 'agency_starter_enqueue_editor_assets' );

/**
 * Register Custom Block Category
 */
function agency_starter_block_category( $categories ) {
    return array_merge(
        array(
            array(
                'slug'  => 'agency-starter',
                'title' => __( 'Agency Starter Blocks', 'agency-starter' ),
                'icon'  => 'layout',
            ),
        ),
        $categories
    );
}
add_filter( 'block_categories_all', 'agency_starter_block_category', 10, 1 );

/**
 * Register Custom Blocks
 */
function agency_starter_register_blocks() {
    $blocks = array(
        'main-banner',
        'cta',
        'image-text',
        'faq',
        'image-faq',
        'services',
        'process',
        'testimonials',
        'text-boxes',
        'simple-banner',
        'wrapper',
    );

    foreach ( $blocks as $block ) {
        $block_path = get_template_directory() . '/blocks/' . $block;
        
        if ( file_exists( $block_path . '/block.json' ) ) {
            register_block_type( $block_path );
        }
    }
}
add_action( 'init', 'agency_starter_register_blocks' );

/**
 * Register Block Patterns
 */
function agency_starter_register_patterns() {
    register_block_pattern_category(
        'agency-starter',
        array( 'label' => __( 'Agency Starter', 'agency-starter' ) )
    );
}
add_action( 'init', 'agency_starter_register_patterns' );

/**
 * Disable default patterns from WordPress core
 */
function agency_starter_disable_remote_patterns() {
    return false;
}
add_filter( 'should_load_remote_block_patterns', 'agency_starter_disable_remote_patterns' );

/**
 * Add custom image sizes
 */
function agency_starter_image_sizes() {
    add_image_size( 'agency-hero', 1920, 1080, true );
    add_image_size( 'agency-card', 600, 400, true );
    add_image_size( 'agency-avatar', 120, 120, true );
}
add_action( 'after_setup_theme', 'agency_starter_image_sizes' );

/**
 * Make custom image sizes available in editor
 */
function agency_starter_custom_image_sizes( $sizes ) {
    return array_merge( $sizes, array(
        'agency-hero'   => __( 'Hero Image', 'agency-starter' ),
        'agency-card'   => __( 'Card Image', 'agency-starter' ),
        'agency-avatar' => __( 'Avatar', 'agency-starter' ),
    ) );
}
add_filter( 'image_size_names_choose', 'agency_starter_custom_image_sizes' );

/**
 * SVG Support
 */
function agency_starter_mime_types( $mimes ) {
    $mimes['svg'] = 'image/svg+xml';
    return $mimes;
}
add_filter( 'upload_mimes', 'agency_starter_mime_types' );

/**
 * Helper function for blocks: Get spacing class
 */
function agency_starter_get_spacing_class( $size = 'medium' ) {
    $classes = array(
        'small'  => 'as-spacing-sm',
        'medium' => 'as-spacing-md',
        'large'  => 'as-spacing-lg',
    );
    return isset( $classes[ $size ] ) ? $classes[ $size ] : $classes['medium'];
}

/**
 * Helper function for blocks: Get background class
 */
function agency_starter_get_bg_class( $style = 'none' ) {
    $classes = array(
        'none'     => '',
        'light'    => 'has-light-background-color has-background',
        'dark'     => 'has-dark-background-color has-background has-light-color',
        'gradient' => 'has-primary-gradient-gradient-background has-background has-light-color',
    );
    return isset( $classes[ $style ] ) ? $classes[ $style ] : '';
}

/**
 * Helper function: Generate button HTML
 */
function agency_starter_button( $args = array() ) {
    $defaults = array(
        'label'  => '',
        'url'    => '#',
        'style'  => 'primary', // primary, secondary, outline
        'size'   => 'medium',  // small, medium, large
        'class'  => '',
    );
    
    $args = wp_parse_args( $args, $defaults );
    
    if ( empty( $args['label'] ) ) {
        return '';
    }

    $classes = array(
        'as-button',
        'as-button--' . $args['style'],
        'as-button--' . $args['size'],
    );

    if ( ! empty( $args['class'] ) ) {
        $classes[] = $args['class'];
    }

    return sprintf(
        '<a href="%s" class="%s">%s</a>',
        esc_url( $args['url'] ),
        esc_attr( implode( ' ', $classes ) ),
        esc_html( $args['label'] )
    );
}
