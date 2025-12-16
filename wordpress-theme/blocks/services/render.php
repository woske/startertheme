<?php
/**
 * Services Block - Server Side Render
 */

defined( 'ABSPATH' ) || exit;

$title            = $attributes['title'] ?? '';
$subtitle         = $attributes['subtitle'] ?? '';
$content          = $attributes['content'] ?? '';
$services         = $attributes['services'] ?? array();
$columns          = $attributes['columns'] ?? 3;
$card_style       = $attributes['cardStyle'] ?? 'elevated';
$background_color = $attributes['backgroundColor'] ?? 'none';
$padding          = $attributes['padding'] ?? 'large';

$wrapper_classes = array(
    'wp-block-agency-starter-services',
    'as-services',
    'as-spacing-' . $padding,
);

if ( 'none' !== $background_color ) {
    $wrapper_classes[] = agency_starter_get_bg_class( $background_color );
}

$wrapper_attributes = get_block_wrapper_attributes( array(
    'class' => implode( ' ', $wrapper_classes ),
) );

// Simple SVG icons
$icons = array(
    'paintbrush' => '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/><path d="M14.5 17.5 4.5 15"/></svg>',
    'code' => '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    'chart-line' => '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
    'lightbulb' => '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
    'rocket' => '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
    'shield' => '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    'globe' => '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    'users' => '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
);
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="as-container">
        <?php if ( $subtitle || $title || $content ) : ?>
            <div class="as-services__header">
                <?php if ( $subtitle ) : ?>
                    <p class="as-subtitle"><?php echo esc_html( $subtitle ); ?></p>
                <?php endif; ?>
                
                <?php if ( $title ) : ?>
                    <h2 class="as-services__title"><?php echo esc_html( $title ); ?></h2>
                <?php endif; ?>
                
                <?php if ( $content ) : ?>
                    <p class="as-services__intro"><?php echo wp_kses_post( $content ); ?></p>
                <?php endif; ?>
            </div>
        <?php endif; ?>
        
        <?php if ( ! empty( $services ) ) : ?>
            <div class="as-grid as-grid--<?php echo esc_attr( $columns ); ?>">
                <?php foreach ( $services as $service ) : ?>
                    <div class="as-card as-service-card as-card--<?php echo esc_attr( $card_style ); ?>">
                        <?php if ( ! empty( $service['icon'] ) && isset( $icons[ $service['icon'] ] ) ) : ?>
                            <div class="as-service-card__icon">
                                <?php echo $icons[ $service['icon'] ]; ?>
                            </div>
                        <?php endif; ?>
                        
                        <?php if ( ! empty( $service['title'] ) ) : ?>
                            <h3 class="as-service-card__title"><?php echo esc_html( $service['title'] ); ?></h3>
                        <?php endif; ?>
                        
                        <?php if ( ! empty( $service['description'] ) ) : ?>
                            <p class="as-service-card__text"><?php echo wp_kses_post( $service['description'] ); ?></p>
                        <?php endif; ?>
                        
                        <?php if ( ! empty( $service['link'] ) ) : ?>
                            <a href="<?php echo esc_url( $service['link'] ); ?>" class="as-service-card__link">
                                <?php esc_html_e( 'Learn more', 'agency-starter' ); ?> →
                            </a>
                        <?php endif; ?>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </div>
</div>
