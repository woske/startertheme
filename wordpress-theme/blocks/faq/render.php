<?php
/**
 * FAQ Block - Server Side Render
 */

defined( 'ABSPATH' ) || exit;

$title            = $attributes['title'] ?? '';
$subtitle         = $attributes['subtitle'] ?? '';
$content          = $attributes['content'] ?? '';
$faqs             = $attributes['faqs'] ?? array();
$block_width      = $attributes['blockWidth'] ?? 'normal';
$allow_multiple   = $attributes['allowMultiple'] ?? false;
$background_color = $attributes['backgroundColor'] ?? 'light';
$padding          = $attributes['padding'] ?? 'large';

$wrapper_classes = array(
    'wp-block-agency-starter-faq',
    'as-faq',
    'as-spacing-' . $padding,
);

if ( 'none' !== $background_color ) {
    $wrapper_classes[] = agency_starter_get_bg_class( $background_color );
}

$container_class = 'as-container';
if ( 'narrow' === $block_width ) {
    $container_class .= ' as-container--narrow';
} elseif ( 'wide' === $block_width ) {
    $container_class .= ' as-container--wide';
}

$wrapper_attributes = get_block_wrapper_attributes( array(
    'class'               => implode( ' ', $wrapper_classes ),
    'data-allow-multiple' => $allow_multiple ? 'true' : 'false',
) );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="<?php echo esc_attr( $container_class ); ?>">
        <?php if ( $subtitle || $title || $content ) : ?>
            <div class="as-faq__header">
                <?php if ( $subtitle ) : ?>
                    <p class="as-subtitle"><?php echo esc_html( $subtitle ); ?></p>
                <?php endif; ?>
                
                <?php if ( $title ) : ?>
                    <h2 class="as-faq__title"><?php echo esc_html( $title ); ?></h2>
                <?php endif; ?>
                
                <?php if ( $content ) : ?>
                    <p class="as-faq__intro"><?php echo wp_kses_post( $content ); ?></p>
                <?php endif; ?>
            </div>
        <?php endif; ?>
        
        <?php if ( ! empty( $faqs ) ) : ?>
            <div class="as-faq__list">
                <?php foreach ( $faqs as $index => $faq ) : ?>
                    <div class="as-faq__item" data-faq-item>
                        <button class="as-faq__question" type="button" aria-expanded="false" aria-controls="faq-answer-<?php echo esc_attr( $index ); ?>">
                            <span><?php echo esc_html( $faq['question'] ); ?></span>
                            <svg class="as-faq__icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </button>
                        <div class="as-faq__answer" id="faq-answer-<?php echo esc_attr( $index ); ?>">
                            <?php echo wp_kses_post( $faq['answer'] ); ?>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </div>
</div>
