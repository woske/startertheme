<?php
defined('ABSPATH')||exit;
$title=$attributes['title']??'';$subtitle=$attributes['subtitle']??'';$content=$attributes['content']??'';
$image_url=$attributes['imageUrl']??'';$image_location=$attributes['imageLocation']??'right';
$image_shape=$attributes['imageShape']??'rounded';$button_label=$attributes['buttonLabel']??'';
$button_url=$attributes['buttonUrl']??'#';$button_style=$attributes['buttonStyle']??'primary';
$background_color=$attributes['backgroundColor']??'none';$padding=$attributes['padding']??'large';
$wrapper_classes=['wp-block-agency-starter-image-text','as-image-text','as-image-text--image-'.$image_location,'as-spacing-'.$padding];
if('none'!==$background_color){$wrapper_classes[]=agency_starter_get_bg_class($background_color);}
$wrapper_attributes=get_block_wrapper_attributes(['class'=>implode(' ',$wrapper_classes)]);
?>
<div <?php echo $wrapper_attributes;?>>
<div class="as-container">
<div class="as-image-text as-image-text--image-<?php echo esc_attr($image_location);?>">
<?php if($image_url):?><div class="as-image-text__media"><img src="<?php echo esc_url($image_url);?>" class="as-image-text__img as-image-text__img--<?php echo esc_attr($image_shape);?>" loading="lazy"/></div><?php endif;?>
<div class="as-image-text__content">
<?php if($subtitle):?><p class="as-subtitle"><?php echo esc_html($subtitle);?></p><?php endif;?>
<?php if($title):?><h2 class="as-image-text__title"><?php echo esc_html($title);?></h2><?php endif;?>
<?php if($content):?><p class="as-image-text__text"><?php echo wp_kses_post($content);?></p><?php endif;?>
<?php if($button_label):?><a href="<?php echo esc_url($button_url);?>" class="as-button as-button--<?php echo esc_attr($button_style);?>"><?php echo esc_html($button_label);?></a><?php endif;?>
</div></div></div></div>
