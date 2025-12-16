<?php
/**
 * Testimonials Block - Server Side Render
 */

defined( 'ABSPATH' ) || exit;

$title            = $attributes['title'] ?? '';
$subtitle         = $attributes['subtitle'] ?? '';
$content          = $attributes['content'] ?? '';
$testimonials     = $attributes['testimonials'] ?? array();
$columns          = $attributes['columns'] ?? 3;
$background_color = $attributes['backgroundColor'] ?? 'light';
$padding          = $attributes['padding'] ?? 'large';

$wrapper_classes = array(
    'wp-block-agency-starter-testimonials',
    'as-testimonials-block',
    'as-spacing-' . $padding,
);

if ( 'none' !== $background_color ) {
    $wrapper_classes[] = agency_starter_get_bg_class( $background_color );
}

$wrapper_attributes = get_block_wrapper_attributes( array(
    'class' => implode( ' ', $wrapper_classes ),
) );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="as-container">
        <?php if ( $subtitle || $title || $content ) : ?>
            <div class="as-testimonials__header">
                <?php if ( $subtitle ) : ?>
                    <p class="as-subtitle"><?php echo esc_html( $subtitle ); ?></p>
                <?php endif; ?>
                
                <?php if ( $title ) : ?>
                    <h2 class="as-testimonials__title"><?php echo esc_html( $title ); ?></h2>
                <?php endif; ?>
                
                <?php if ( $content ) : ?>
                    <p class="as-testimonials__intro"><?php echo wp_kses_post( $content ); ?></p>
                <?php endif; ?>
            </div>
        <?php endif; ?>
        
        <?php if ( ! empty( $testimonials ) ) : ?>
            <div class="as-grid as-grid--<?php echo esc_attr( $columns ); ?>">
                <?php foreach ( $testimonials as $testimonial ) : ?>
                    <div class="as-card as-testimonial-card as-card--bordered">
                        <?php if ( ! empty( $testimonial['quote'] ) ) : ?>
                            <p class="as-testimonial-card__quote"><?php echo wp_kses_post( $testimonial['quote'] ); ?></p>
                        <?php endif; ?>
                        
                        <div class="as-testimonial-card__author">
                            <?php if ( ! empty( $testimonial['photo'] ) ) : ?>
                                <img src="<?php echo esc_url( $testimonial['photo'] ); ?>" 
                                     alt="<?php echo esc_attr( $testimonial['name'] ); ?>" 
                                     class="as-testimonial-card__avatar" 
                                     loading="lazy" />
                            <?php endif; ?>
                            
                            <div>
                                <?php if ( ! empty( $testimonial['name'] ) ) : ?>
                                    <div class="as-testimonial-card__name"><?php echo esc_html( $testimonial['name'] ); ?></div>
                                <?php endif; ?>
                                
                                <?php if ( ! empty( $testimonial['role'] ) ) : ?>
                                    <div class="as-testimonial-card__role"><?php echo esc_html( $testimonial['role'] ); ?></div>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </div>
</div>
