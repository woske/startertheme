<?php
defined('ABSPATH')||exit;
$title=$attributes['title']??'';$bg_image_url=$attributes['bgImageUrl']??'';
$height=$attributes['height']??'medium';$overlay_strength=$attributes['overlayStrength']??'medium';
$wrapper_attributes=get_block_wrapper_attributes(['class'=>'wp-block-agency-starter-simple-banner as-simple-banner as-simple-banner--'.$height]);
?>
<div <?php echo $wrapper_attributes;?>>
<?php if($bg_image_url):?><div class="as-simple-banner__bg"><img src="<?php echo esc_url($bg_image_url);?>" alt="" loading="eager"/><div class="as-simple-banner__overlay as-simple-banner__overlay--<?php echo esc_attr($overlay_strength);?>"></div></div><?php endif;?>
<?php if($title):?><h1 class="as-simple-banner__title"><?php echo esc_html($title);?></h1><?php endif;?>
</div>
