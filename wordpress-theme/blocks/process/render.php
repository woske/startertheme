<?php
/**
 * Process Block - Server Side Render
 */

defined( 'ABSPATH' ) || exit;

$title            = $attributes['title'] ?? '';
$subtitle         = $attributes['subtitle'] ?? '';
$content          = $attributes['content'] ?? '';
$steps            = $attributes['steps'] ?? array();
$layout           = $attributes['layout'] ?? 'vertical';
$background_color = $attributes['backgroundColor'] ?? 'none';
$padding          = $attributes['padding'] ?? 'large';

$wrapper_classes = array(
    'wp-block-agency-starter-process',
    'as-process-block',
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
            <div class="as-process__header">
                <?php if ( $subtitle ) : ?>
                    <p class="as-subtitle"><?php echo esc_html( $subtitle ); ?></p>
                <?php endif; ?>
                
                <?php if ( $title ) : ?>
                    <h2 class="as-process__title"><?php echo esc_html( $title ); ?></h2>
                <?php endif; ?>
                
                <?php if ( $content ) : ?>
                    <p class="as-process__intro"><?php echo wp_kses_post( $content ); ?></p>
                <?php endif; ?>
            </div>
        <?php endif; ?>
        
        <?php if ( ! empty( $steps ) ) : ?>
            <div class="as-process as-process--<?php echo esc_attr( $layout ); ?>">
                <?php foreach ( $steps as $step ) : ?>
                    <div class="as-process-step">
                        <div class="as-process-step__number"><?php echo esc_html( $step['number'] ); ?></div>
                        <div class="as-process-step__content">
                            <?php if ( ! empty( $step['title'] ) ) : ?>
                                <h3 class="as-process-step__title"><?php echo esc_html( $step['title'] ); ?></h3>
                            <?php endif; ?>
                            <?php if ( ! empty( $step['description'] ) ) : ?>
                                <p class="as-process-step__text"><?php echo wp_kses_post( $step['description'] ); ?></p>
                            <?php endif; ?>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </div>
</div>
