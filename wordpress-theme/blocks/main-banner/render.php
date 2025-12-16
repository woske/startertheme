<?php
/**
 * Main Banner Block - Server Side Render
 *
 * @package Agency_Starter
 */

defined( 'ABSPATH' ) || exit;

$title              = $attributes['title'] ?? '';
$subtitle           = $attributes['subtitle'] ?? '';
$content            = $attributes['content'] ?? '';
$image_url          = $attributes['imageUrl'] ?? '';
$image_alt          = $attributes['imageAlt'] ?? '';
$layout             = $attributes['layout'] ?? 'split';
$image_position     = $attributes['imagePosition'] ?? 'right';
$show_overlay       = $attributes['showOverlay'] ?? true;
$button_label       = $attributes['buttonLabel'] ?? '';
$button_url         = $attributes['buttonUrl'] ?? '#';
$button_style       = $attributes['buttonStyle'] ?? 'primary';
$secondary_label    = $attributes['secondaryButtonLabel'] ?? '';
$secondary_url      = $attributes['secondaryButtonUrl'] ?? '#';
$background_color   = $attributes['backgroundColor'] ?? 'none';
$padding            = $attributes['padding'] ?? 'medium';

$wrapper_classes = array(
    'wp-block-agency-starter-main-banner',
    'as-main-banner',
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
    <?php if ( 'split' === $layout ) : ?>
        <div class="as-container as-main-banner--split as-main-banner--image-<?php echo esc_attr( $image_position ); ?>">
            <div class="as-main-banner__content">
                <?php if ( $subtitle ) : ?>
                    <p class="as-subtitle"><?php echo esc_html( $subtitle ); ?></p>
                <?php endif; ?>
                
                <?php if ( $title ) : ?>
                    <h1 class="as-main-banner__title"><?php echo esc_html( $title ); ?></h1>
                <?php endif; ?>
                
                <?php if ( $content ) : ?>
                    <p class="as-main-banner__text"><?php echo wp_kses_post( $content ); ?></p>
                <?php endif; ?>
                
                <?php if ( $button_label || $secondary_label ) : ?>
                    <div class="as-main-banner__buttons">
                        <?php if ( $button_label ) : ?>
                            <a href="<?php echo esc_url( $button_url ); ?>" class="as-button as-button--<?php echo esc_attr( $button_style ); ?>">
                                <?php echo esc_html( $button_label ); ?>
                            </a>
                        <?php endif; ?>
                        
                        <?php if ( $secondary_label ) : ?>
                            <a href="<?php echo esc_url( $secondary_url ); ?>" class="as-button as-button--outline">
                                <?php echo esc_html( $secondary_label ); ?>
                            </a>
                        <?php endif; ?>
                    </div>
                <?php endif; ?>
            </div>
            
            <?php if ( $image_url ) : ?>
                <div class="as-main-banner__image">
                    <img src="<?php echo esc_url( $image_url ); ?>" alt="<?php echo esc_attr( $image_alt ); ?>" loading="eager" />
                </div>
            <?php endif; ?>
        </div>
    <?php else : ?>
        <div class="as-main-banner--hero">
            <?php if ( $image_url ) : ?>
                <div class="as-main-banner__bg">
                    <img src="<?php echo esc_url( $image_url ); ?>" alt="<?php echo esc_attr( $image_alt ); ?>" loading="eager" />
                    <?php if ( $show_overlay ) : ?>
                        <div class="as-main-banner__overlay"></div>
                    <?php endif; ?>
                </div>
            <?php endif; ?>
            
            <div class="as-container as-main-banner__content">
                <?php if ( $subtitle ) : ?>
                    <p class="as-subtitle"><?php echo esc_html( $subtitle ); ?></p>
                <?php endif; ?>
                
                <?php if ( $title ) : ?>
                    <h1 class="as-main-banner__title"><?php echo esc_html( $title ); ?></h1>
                <?php endif; ?>
                
                <?php if ( $content ) : ?>
                    <p class="as-main-banner__text"><?php echo wp_kses_post( $content ); ?></p>
                <?php endif; ?>
                
                <?php if ( $button_label || $secondary_label ) : ?>
                    <div class="as-main-banner__buttons">
                        <?php if ( $button_label ) : ?>
                            <a href="<?php echo esc_url( $button_url ); ?>" class="as-button as-button--<?php echo esc_attr( $button_style ); ?>">
                                <?php echo esc_html( $button_label ); ?>
                            </a>
                        <?php endif; ?>
                        
                        <?php if ( $secondary_label ) : ?>
                            <a href="<?php echo esc_url( $secondary_url ); ?>" class="as-button as-button--outline as-button--light">
                                <?php echo esc_html( $secondary_label ); ?>
                            </a>
                        <?php endif; ?>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    <?php endif; ?>
</div>
