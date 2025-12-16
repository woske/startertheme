<?php
/**
 * CTA Block - Server Side Render
 */

defined( 'ABSPATH' ) || exit;

$title            = $attributes['title'] ?? '';
$subtitle         = $attributes['subtitle'] ?? '';
$content          = $attributes['content'] ?? '';
$layout           = $attributes['layout'] ?? 'centered';
$button_label     = $attributes['buttonLabel'] ?? '';
$button_url       = $attributes['buttonUrl'] ?? '#';
$button_style     = $attributes['buttonStyle'] ?? 'secondary';
$background_color = $attributes['backgroundColor'] ?? 'gradient';
$padding          = $attributes['padding'] ?? 'large';

$wrapper_classes = array(
    'wp-block-agency-starter-cta',
    'as-cta',
    'as-cta--' . $layout,
    'as-spacing-' . $padding,
);

$is_dark = in_array( $background_color, array( 'dark', 'gradient' ), true );

if ( 'none' !== $background_color ) {
    $wrapper_classes[] = agency_starter_get_bg_class( $background_color );
}

$wrapper_attributes = get_block_wrapper_attributes( array(
    'class' => implode( ' ', $wrapper_classes ),
) );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="as-container">
        <div class="as-cta__inner as-cta--<?php echo esc_attr( $layout ); ?>">
            <div class="as-cta__content">
                <?php if ( $subtitle ) : ?>
                    <p class="as-subtitle"><?php echo esc_html( $subtitle ); ?></p>
                <?php endif; ?>
                
                <?php if ( $title ) : ?>
                    <h2 class="as-cta__title"><?php echo esc_html( $title ); ?></h2>
                <?php endif; ?>
                
                <?php if ( $content ) : ?>
                    <p class="as-cta__text"><?php echo wp_kses_post( $content ); ?></p>
                <?php endif; ?>
            </div>
            
            <?php if ( $button_label ) : ?>
                <div class="as-cta__actions">
                    <a href="<?php echo esc_url( $button_url ); ?>" class="as-button as-button--<?php echo esc_attr( $button_style ); ?><?php echo $is_dark ? ' as-button--light' : ''; ?>">
                        <?php echo esc_html( $button_label ); ?>
                    </a>
                </div>
            <?php endif; ?>
        </div>
    </div>
</div>
