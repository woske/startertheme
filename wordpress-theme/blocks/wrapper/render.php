<?php
defined('ABSPATH')||exit;
$title=$attributes['title']??'';$subtitle=$attributes['subtitle']??'';
$block_width=$attributes['blockWidth']??'normal';$background_color=$attributes['backgroundColor']??'none';
$padding=$attributes['padding']??'large';
$wrapper_classes=['wp-block-agency-starter-wrapper','as-wrapper','as-spacing-'.$padding];
if('none'!==$background_color){$wrapper_classes[]=agency_starter_get_bg_class($background_color);}
$container_class='as-container';if('narrow'===$block_width){$container_class.=' as-container--narrow';}elseif('wide'===$block_width){$container_class.=' as-container--wide';}
$wrapper_attributes=get_block_wrapper_attributes(['class'=>implode(' ',$wrapper_classes)]);
?>
<div <?php echo $wrapper_attributes;?>>
<div class="<?php echo esc_attr($container_class);?>">
<?php if($subtitle||$title):?><div class="as-wrapper__header">
<?php if($subtitle):?><p class="as-subtitle"><?php echo esc_html($subtitle);?></p><?php endif;?>
<?php if($title):?><h2 class="as-wrapper__title"><?php echo esc_html($title);?></h2><?php endif;?>
</div><?php endif;?>
<div class="as-wrapper__content"><?php echo $content;?></div>
</div></div>
