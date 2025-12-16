/**
 * CTA Block - Editor Script
 */
(function (wp) {
    const { registerBlockType } = wp.blocks;
    const { useBlockProps, InspectorControls, RichText } = wp.blockEditor;
    const { PanelBody, SelectControl, TextControl } = wp.components;
    const { Fragment } = wp.element;

    registerBlockType('agency-starter/cta', {
        edit: function (props) {
            const { attributes, setAttributes } = props;
            const { title, subtitle, content, layout, buttonLabel, buttonUrl, buttonStyle, backgroundColor, padding } = attributes;

            const bgClasses = {
                'none': '',
                'light': 'has-light-background-color has-background',
                'dark': 'has-dark-background-color has-background',
                'gradient': 'has-primary-gradient-gradient-background has-background'
            };

            const blockProps = useBlockProps({
                className: `as-cta as-cta--${layout} ${bgClasses[backgroundColor]} as-spacing-${padding}`
            });

            const isDark = backgroundColor === 'dark' || backgroundColor === 'gradient';

            return Fragment(
                {},
                wp.element.createElement(
                    InspectorControls,
                    {},
                    wp.element.createElement(
                        PanelBody,
                        { title: 'Layout Settings', initialOpen: true },
                        wp.element.createElement(SelectControl, {
                            label: 'Layout',
                            value: layout,
                            options: [
                                { label: 'Centered', value: 'centered' },
                                { label: 'Split', value: 'split' }
                            ],
                            onChange: (value) => setAttributes({ layout: value })
                        }),
                        wp.element.createElement(SelectControl, {
                            label: 'Background',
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
                        { title: 'Button', initialOpen: false },
                        wp.element.createElement(TextControl, {
                            label: 'Label',
                            value: buttonLabel,
                            onChange: (value) => setAttributes({ buttonLabel: value })
                        }),
                        wp.element.createElement(TextControl, {
                            label: 'URL',
                            value: buttonUrl,
                            onChange: (value) => setAttributes({ buttonUrl: value })
                        }),
                        wp.element.createElement(SelectControl, {
                            label: 'Style',
                            value: buttonStyle,
                            options: [
                                { label: 'Primary', value: 'primary' },
                                { label: 'Secondary', value: 'secondary' },
                                { label: 'Outline', value: 'outline' }
                            ],
                            onChange: (value) => setAttributes({ buttonStyle: value })
                        })
                    )
                ),
                wp.element.createElement(
                    'div',
                    blockProps,
                    wp.element.createElement(
                        'div',
                        { className: 'as-cta__content' },
                        wp.element.createElement(RichText, {
                            tagName: 'p',
                            className: 'as-subtitle',
                            value: subtitle,
                            onChange: (value) => setAttributes({ subtitle: value }),
                            placeholder: 'Subtitle...',
                            style: { color: isDark ? 'var(--wp--preset--color--secondary-light)' : undefined }
                        }),
                        wp.element.createElement(RichText, {
                            tagName: 'h2',
                            className: 'as-cta__title',
                            value: title,
                            onChange: (value) => setAttributes({ title: value }),
                            placeholder: 'Enter title...',
                            style: { color: isDark ? '#fff' : undefined }
                        }),
                        wp.element.createElement(RichText, {
                            tagName: 'p',
                            className: 'as-cta__text',
                            value: content,
                            onChange: (value) => setAttributes({ content: value }),
                            placeholder: 'Enter description...',
                            style: { color: isDark ? 'rgba(255,255,255,0.9)' : undefined }
                        })
                    ),
                    wp.element.createElement(
                        'div',
                        { className: 'as-cta__actions' },
                        buttonLabel && wp.element.createElement(
                            'span',
                            { className: `as-button as-button--${buttonStyle}` },
                            buttonLabel
                        )
                    )
                )
            );
        },
        save: function () {
            return null;
        }
    });
})(window.wp);
