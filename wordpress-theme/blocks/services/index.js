/**
 * Services Block - Editor Script
 */
(function (wp) {
    const { registerBlockType } = wp.blocks;
    const { useBlockProps, InspectorControls, RichText } = wp.blockEditor;
    const { PanelBody, SelectControl, TextControl, TextareaControl, Button } = wp.components;
    const { Fragment, useState } = wp.element;

    const iconOptions = [
        { label: 'Paintbrush', value: 'paintbrush' },
        { label: 'Code', value: 'code' },
        { label: 'Chart', value: 'chart-line' },
        { label: 'Lightbulb', value: 'lightbulb' },
        { label: 'Rocket', value: 'rocket' },
        { label: 'Shield', value: 'shield' },
        { label: 'Globe', value: 'globe' },
        { label: 'Users', value: 'users' }
    ];

    registerBlockType('agency-starter/services', {
        edit: function (props) {
            const { attributes, setAttributes } = props;
            const { title, subtitle, content, services, columns, cardStyle, backgroundColor, padding } = attributes;

            const blockProps = useBlockProps({
                className: `as-services as-spacing-${padding}`
            });

            const updateService = (index, field, value) => {
                const newServices = [...services];
                newServices[index] = { ...newServices[index], [field]: value };
                setAttributes({ services: newServices });
            };

            const addService = () => {
                setAttributes({
                    services: [...services, { title: 'New Service', description: 'Service description', icon: 'lightbulb', link: '' }]
                });
            };

            const removeService = (index) => {
                const newServices = services.filter((_, i) => i !== index);
                setAttributes({ services: newServices });
            };

            return Fragment(
                {},
                wp.element.createElement(
                    InspectorControls,
                    {},
                    wp.element.createElement(
                        PanelBody,
                        { title: 'Layout', initialOpen: true },
                        wp.element.createElement(SelectControl, {
                            label: 'Columns',
                            value: columns,
                            options: [
                                { label: '2 Columns', value: 2 },
                                { label: '3 Columns', value: 3 },
                                { label: '4 Columns', value: 4 }
                            ],
                            onChange: (value) => setAttributes({ columns: parseInt(value) })
                        }),
                        wp.element.createElement(SelectControl, {
                            label: 'Card Style',
                            value: cardStyle,
                            options: [
                                { label: 'Bordered', value: 'bordered' },
                                { label: 'Elevated', value: 'elevated' }
                            ],
                            onChange: (value) => setAttributes({ cardStyle: value })
                        }),
                        wp.element.createElement(SelectControl, {
                            label: 'Background',
                            value: backgroundColor,
                            options: [
                                { label: 'None', value: 'none' },
                                { label: 'Light', value: 'light' },
                                { label: 'Dark', value: 'dark' }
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
                        { title: 'Services', initialOpen: false },
                        services.map((service, index) => wp.element.createElement(
                            'div',
                            { key: index, className: 'as-repeater-item' },
                            wp.element.createElement(
                                'div',
                                { className: 'as-repeater-item__header' },
                                wp.element.createElement('span', { className: 'as-repeater-item__title' }, `Service ${index + 1}`),
                                wp.element.createElement(Button, {
                                    isDestructive: true,
                                    isSmall: true,
                                    onClick: () => removeService(index)
                                }, 'Remove')
                            ),
                            wp.element.createElement(TextControl, {
                                label: 'Title',
                                value: service.title,
                                onChange: (value) => updateService(index, 'title', value)
                            }),
                            wp.element.createElement(TextareaControl, {
                                label: 'Description',
                                value: service.description,
                                onChange: (value) => updateService(index, 'description', value)
                            }),
                            wp.element.createElement(SelectControl, {
                                label: 'Icon',
                                value: service.icon,
                                options: iconOptions,
                                onChange: (value) => updateService(index, 'icon', value)
                            }),
                            wp.element.createElement(TextControl, {
                                label: 'Link (optional)',
                                value: service.link,
                                onChange: (value) => updateService(index, 'link', value)
                            })
                        )),
                        wp.element.createElement(Button, {
                            variant: 'secondary',
                            onClick: addService,
                            style: { marginTop: '10px' }
                        }, 'Add Service')
                    )
                ),
                wp.element.createElement(
                    'div',
                    blockProps,
                    wp.element.createElement(
                        'div',
                        { className: 'as-services__header' },
                        wp.element.createElement(RichText, {
                            tagName: 'p',
                            className: 'as-subtitle',
                            value: subtitle,
                            onChange: (value) => setAttributes({ subtitle: value }),
                            placeholder: 'Subtitle...'
                        }),
                        wp.element.createElement(RichText, {
                            tagName: 'h2',
                            className: 'as-services__title',
                            value: title,
                            onChange: (value) => setAttributes({ title: value }),
                            placeholder: 'Enter title...'
                        }),
                        wp.element.createElement(RichText, {
                            tagName: 'p',
                            className: 'as-services__intro',
                            value: content,
                            onChange: (value) => setAttributes({ content: value }),
                            placeholder: 'Enter description...'
                        })
                    ),
                    wp.element.createElement(
                        'div',
                        { className: `as-grid as-grid--${columns}` },
                        services.map((service, index) => wp.element.createElement(
                            'div',
                            { key: index, className: `as-card as-service-card as-card--${cardStyle}` },
                            wp.element.createElement('div', { className: 'as-service-card__icon' }, '●'),
                            wp.element.createElement('h3', { className: 'as-service-card__title' }, service.title),
                            wp.element.createElement('p', { className: 'as-service-card__text' }, service.description),
                            service.link && wp.element.createElement(
                                'a',
                                { className: 'as-service-card__link', href: '#' },
                                'Learn more →'
                            )
                        ))
                    )
                )
            );
        },
        save: function () {
            return null;
        }
    });
})(window.wp);
