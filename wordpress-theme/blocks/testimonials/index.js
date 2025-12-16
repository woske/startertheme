/**
 * Testimonials Block - Editor Script
 */
(function (wp) {
    const { registerBlockType } = wp.blocks;
    const { useBlockProps, InspectorControls, RichText, MediaUpload, MediaUploadCheck } = wp.blockEditor;
    const { PanelBody, SelectControl, TextControl, TextareaControl, Button } = wp.components;
    const { Fragment } = wp.element;

    registerBlockType('agency-starter/testimonials', {
        edit: function (props) {
            const { attributes, setAttributes } = props;
            const { title, subtitle, content, testimonials, columns, backgroundColor, padding } = attributes;

            const blockProps = useBlockProps({
                className: `as-testimonials-block as-spacing-${padding}`
            });

            const updateTestimonial = (index, field, value) => {
                const newTestimonials = [...testimonials];
                newTestimonials[index] = { ...newTestimonials[index], [field]: value };
                setAttributes({ testimonials: newTestimonials });
            };

            const addTestimonial = () => {
                setAttributes({
                    testimonials: [...testimonials, { quote: 'New testimonial...', name: 'Client Name', role: 'Position', photo: '' }]
                });
            };

            const removeTestimonial = (index) => {
                const newTestimonials = testimonials.filter((_, i) => i !== index);
                setAttributes({ testimonials: newTestimonials });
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
                                { label: '1 Column', value: 1 },
                                { label: '2 Columns', value: 2 },
                                { label: '3 Columns', value: 3 }
                            ],
                            onChange: (value) => setAttributes({ columns: parseInt(value) })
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
                        { title: 'Testimonials', initialOpen: false },
                        testimonials.map((t, index) => wp.element.createElement(
                            'div',
                            { key: index, className: 'as-repeater-item' },
                            wp.element.createElement(
                                'div',
                                { className: 'as-repeater-item__header' },
                                wp.element.createElement('span', { className: 'as-repeater-item__title' }, t.name || `Testimonial ${index + 1}`),
                                wp.element.createElement(Button, {
                                    isDestructive: true,
                                    isSmall: true,
                                    onClick: () => removeTestimonial(index)
                                }, 'Remove')
                            ),
                            wp.element.createElement(TextareaControl, {
                                label: 'Quote',
                                value: t.quote,
                                onChange: (value) => updateTestimonial(index, 'quote', value)
                            }),
                            wp.element.createElement(TextControl, {
                                label: 'Name',
                                value: t.name,
                                onChange: (value) => updateTestimonial(index, 'name', value)
                            }),
                            wp.element.createElement(TextControl, {
                                label: 'Role/Position',
                                value: t.role,
                                onChange: (value) => updateTestimonial(index, 'role', value)
                            }),
                            wp.element.createElement(
                                MediaUploadCheck,
                                {},
                                wp.element.createElement(MediaUpload, {
                                    onSelect: (media) => updateTestimonial(index, 'photo', media.url),
                                    allowedTypes: ['image'],
                                    render: ({ open }) => wp.element.createElement(
                                        'div',
                                        {},
                                        t.photo ? wp.element.createElement(
                                            Fragment,
                                            {},
                                            wp.element.createElement('img', {
                                                src: t.photo,
                                                style: { width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', marginBottom: '8px' }
                                            }),
                                            wp.element.createElement(Button, {
                                                onClick: open,
                                                variant: 'secondary',
                                                isSmall: true,
                                                style: { marginRight: '8px' }
                                            }, 'Change'),
                                            wp.element.createElement(Button, {
                                                onClick: () => updateTestimonial(index, 'photo', ''),
                                                variant: 'tertiary',
                                                isSmall: true,
                                                isDestructive: true
                                            }, 'Remove')
                                        ) : wp.element.createElement(Button, {
                                            onClick: open,
                                            variant: 'secondary',
                                            isSmall: true
                                        }, 'Add Photo')
                                    )
                                })
                            )
                        )),
                        wp.element.createElement(Button, {
                            variant: 'secondary',
                            onClick: addTestimonial,
                            style: { marginTop: '10px' }
                        }, 'Add Testimonial')
                    )
                ),
                wp.element.createElement(
                    'div',
                    blockProps,
                    wp.element.createElement(
                        'div',
                        { className: 'as-testimonials__header' },
                        wp.element.createElement(RichText, {
                            tagName: 'p',
                            className: 'as-subtitle',
                            value: subtitle,
                            onChange: (value) => setAttributes({ subtitle: value }),
                            placeholder: 'Subtitle...'
                        }),
                        wp.element.createElement(RichText, {
                            tagName: 'h2',
                            className: 'as-testimonials__title',
                            value: title,
                            onChange: (value) => setAttributes({ title: value }),
                            placeholder: 'Title...'
                        }),
                        wp.element.createElement(RichText, {
                            tagName: 'p',
                            className: 'as-testimonials__intro',
                            value: content,
                            onChange: (value) => setAttributes({ content: value }),
                            placeholder: 'Introduction...'
                        })
                    ),
                    wp.element.createElement(
                        'div',
                        { className: `as-grid as-grid--${columns}` },
                        testimonials.map((t, index) => wp.element.createElement(
                            'div',
                            { key: index, className: 'as-card as-testimonial-card as-card--bordered' },
                            wp.element.createElement('p', { className: 'as-testimonial-card__quote' }, t.quote),
                            wp.element.createElement(
                                'div',
                                { className: 'as-testimonial-card__author' },
                                t.photo && wp.element.createElement('img', {
                                    src: t.photo,
                                    className: 'as-testimonial-card__avatar',
                                    alt: t.name
                                }),
                                wp.element.createElement(
                                    'div',
                                    {},
                                    wp.element.createElement('div', { className: 'as-testimonial-card__name' }, t.name),
                                    wp.element.createElement('div', { className: 'as-testimonial-card__role' }, t.role)
                                )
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
