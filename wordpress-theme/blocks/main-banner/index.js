/**
 * Main Banner Block - Editor Script
 */
(function (wp) {
    const { registerBlockType } = wp.blocks;
    const { useBlockProps, MediaUpload, MediaUploadCheck, InspectorControls, RichText } = wp.blockEditor;
    const { PanelBody, SelectControl, TextControl, ToggleControl, Button } = wp.components;
    const { Fragment } = wp.element;

    registerBlockType('agency-starter/main-banner', {
        edit: function (props) {
            const { attributes, setAttributes } = props;
            const {
                title, subtitle, content, imageUrl, imageId, imageAlt,
                layout, imagePosition, showOverlay,
                buttonLabel, buttonUrl, buttonStyle,
                secondaryButtonLabel, secondaryButtonUrl,
                backgroundColor, padding
            } = attributes;

            const blockProps = useBlockProps({
                className: `as-main-banner as-main-banner--${layout} as-spacing-${padding}`
            });

            const onSelectImage = (media) => {
                setAttributes({
                    imageUrl: media.url,
                    imageId: media.id,
                    imageAlt: media.alt || ''
                });
            };

            const onRemoveImage = () => {
                setAttributes({
                    imageUrl: '',
                    imageId: undefined,
                    imageAlt: ''
                });
            };

            return Fragment(
                {},
                // Inspector Controls
                wp.element.createElement(
                    InspectorControls,
                    {},
                    wp.element.createElement(
                        PanelBody,
                        { title: 'Layout Settings', initialOpen: true },
                        wp.element.createElement(SelectControl, {
                            label: 'Layout Style',
                            value: layout,
                            options: [
                                { label: 'Split (Image + Content)', value: 'split' },
                                { label: 'Background Hero', value: 'hero' }
                            ],
                            onChange: (value) => setAttributes({ layout: value })
                        }),
                        layout === 'split' && wp.element.createElement(SelectControl, {
                            label: 'Image Position',
                            value: imagePosition,
                            options: [
                                { label: 'Right', value: 'right' },
                                { label: 'Left', value: 'left' }
                            ],
                            onChange: (value) => setAttributes({ imagePosition: value })
                        }),
                        layout === 'hero' && wp.element.createElement(ToggleControl, {
                            label: 'Show Overlay',
                            checked: showOverlay,
                            onChange: (value) => setAttributes({ showOverlay: value })
                        })
                    ),
                    wp.element.createElement(
                        PanelBody,
                        { title: 'Background & Spacing', initialOpen: false },
                        wp.element.createElement(SelectControl, {
                            label: 'Background Style',
                            value: backgroundColor,
                            options: [
                                { label: 'None', value: 'none' },
                                { label: 'Light', value: 'light' },
                                { label: 'Dark', value: 'dark' },
                                { label: 'Gradient', value: 'gradient' }
                            ],
                            onChange: (value) => setAttributes({ backgroundColor: value })
                        }),
                        wp.element.createElement(SelectControl, {
                            label: 'Padding',
                            value: padding,
                            options: [
                                { label: 'Small', value: 'small' },
                                { label: 'Medium', value: 'medium' },
                                { label: 'Large', value: 'large' }
                            ],
                            onChange: (value) => setAttributes({ padding: value })
                        })
                    ),
                    wp.element.createElement(
                        PanelBody,
                        { title: 'Primary Button', initialOpen: false },
                        wp.element.createElement(TextControl, {
                            label: 'Button Label',
                            value: buttonLabel,
                            onChange: (value) => setAttributes({ buttonLabel: value })
                        }),
                        wp.element.createElement(TextControl, {
                            label: 'Button URL',
                            value: buttonUrl,
                            onChange: (value) => setAttributes({ buttonUrl: value })
                        }),
                        wp.element.createElement(SelectControl, {
                            label: 'Button Style',
                            value: buttonStyle,
                            options: [
                                { label: 'Primary', value: 'primary' },
                                { label: 'Secondary', value: 'secondary' },
                                { label: 'Outline', value: 'outline' }
                            ],
                            onChange: (value) => setAttributes({ buttonStyle: value })
                        })
                    ),
                    wp.element.createElement(
                        PanelBody,
                        { title: 'Secondary Button', initialOpen: false },
                        wp.element.createElement(TextControl, {
                            label: 'Button Label (leave empty to hide)',
                            value: secondaryButtonLabel,
                            onChange: (value) => setAttributes({ secondaryButtonLabel: value })
                        }),
                        wp.element.createElement(TextControl, {
                            label: 'Button URL',
                            value: secondaryButtonUrl,
                            onChange: (value) => setAttributes({ secondaryButtonUrl: value })
                        })
                    ),
                    wp.element.createElement(
                        PanelBody,
                        { title: 'Image', initialOpen: false },
                        wp.element.createElement(
                            MediaUploadCheck,
                            {},
                            wp.element.createElement(MediaUpload, {
                                onSelect: onSelectImage,
                                allowedTypes: ['image'],
                                value: imageId,
                                render: ({ open }) => wp.element.createElement(
                                    'div',
                                    {},
                                    imageUrl ? wp.element.createElement(
                                        Fragment,
                                        {},
                                        wp.element.createElement('img', {
                                            src: imageUrl,
                                            alt: imageAlt,
                                            style: { maxWidth: '100%', marginBottom: '10px' }
                                        }),
                                        wp.element.createElement(Button, {
                                            onClick: open,
                                            variant: 'secondary',
                                            style: { marginRight: '8px' }
                                        }, 'Replace Image'),
                                        wp.element.createElement(Button, {
                                            onClick: onRemoveImage,
                                            variant: 'tertiary',
                                            isDestructive: true
                                        }, 'Remove')
                                    ) : wp.element.createElement(Button, {
                                        onClick: open,
                                        variant: 'primary'
                                    }, 'Select Image')
                                )
                            })
                        ),
                        imageUrl && wp.element.createElement(TextControl, {
                            label: 'Image Alt Text',
                            value: imageAlt,
                            onChange: (value) => setAttributes({ imageAlt: value })
                        })
                    )
                ),
                // Block Content
                wp.element.createElement(
                    'div',
                    blockProps,
                    layout === 'split' ? (
                        wp.element.createElement(
                            'div',
                            { className: `as-main-banner--split as-main-banner--image-${imagePosition}` },
                            wp.element.createElement(
                                'div',
                                { className: 'as-main-banner__content' },
                                wp.element.createElement(RichText, {
                                    tagName: 'p',
                                    className: 'as-subtitle',
                                    value: subtitle,
                                    onChange: (value) => setAttributes({ subtitle: value }),
                                    placeholder: 'Subtitle...'
                                }),
                                wp.element.createElement(RichText, {
                                    tagName: 'h1',
                                    className: 'as-main-banner__title',
                                    value: title,
                                    onChange: (value) => setAttributes({ title: value }),
                                    placeholder: 'Enter title...'
                                }),
                                wp.element.createElement(RichText, {
                                    tagName: 'p',
                                    className: 'as-main-banner__text',
                                    value: content,
                                    onChange: (value) => setAttributes({ content: value }),
                                    placeholder: 'Enter description...'
                                }),
                                wp.element.createElement(
                                    'div',
                                    { className: 'as-main-banner__buttons' },
                                    buttonLabel && wp.element.createElement(
                                        'span',
                                        { className: `as-button as-button--${buttonStyle}` },
                                        buttonLabel
                                    ),
                                    secondaryButtonLabel && wp.element.createElement(
                                        'span',
                                        { className: 'as-button as-button--outline' },
                                        secondaryButtonLabel
                                    )
                                )
                            ),
                            wp.element.createElement(
                                'div',
                                { className: 'as-main-banner__image' },
                                imageUrl ? wp.element.createElement('img', {
                                    src: imageUrl,
                                    alt: imageAlt
                                }) : wp.element.createElement(
                                    'div',
                                    { className: 'as-block-placeholder' },
                                    wp.element.createElement('p', {}, 'Select an image from the sidebar')
                                )
                            )
                        )
                    ) : (
                        wp.element.createElement(
                            'div',
                            { className: 'as-main-banner--hero' },
                            imageUrl && wp.element.createElement(
                                'div',
                                { className: 'as-main-banner__bg' },
                                wp.element.createElement('img', { src: imageUrl, alt: imageAlt }),
                                showOverlay && wp.element.createElement('div', { className: 'as-main-banner__overlay' })
                            ),
                            wp.element.createElement(
                                'div',
                                { className: 'as-main-banner__content', style: { color: imageUrl ? '#fff' : 'inherit' } },
                                wp.element.createElement(RichText, {
                                    tagName: 'p',
                                    className: 'as-subtitle',
                                    value: subtitle,
                                    onChange: (value) => setAttributes({ subtitle: value }),
                                    placeholder: 'Subtitle...'
                                }),
                                wp.element.createElement(RichText, {
                                    tagName: 'h1',
                                    className: 'as-main-banner__title',
                                    value: title,
                                    onChange: (value) => setAttributes({ title: value }),
                                    placeholder: 'Enter title...'
                                }),
                                wp.element.createElement(RichText, {
                                    tagName: 'p',
                                    className: 'as-main-banner__text',
                                    value: content,
                                    onChange: (value) => setAttributes({ content: value }),
                                    placeholder: 'Enter description...'
                                }),
                                wp.element.createElement(
                                    'div',
                                    { className: 'as-main-banner__buttons' },
                                    buttonLabel && wp.element.createElement(
                                        'span',
                                        { className: `as-button as-button--${buttonStyle}` },
                                        buttonLabel
                                    ),
                                    secondaryButtonLabel && wp.element.createElement(
                                        'span',
                                        { className: 'as-button as-button--outline as-button--light' },
                                        secondaryButtonLabel
                                    )
                                )
                            )
                        )
                    )
                )
            );
        },

        save: function () {
            return null; // Dynamic block, rendered via PHP
        }
    });
})(window.wp);
