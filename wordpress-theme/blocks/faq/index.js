/**
 * FAQ Block - Editor Script
 */
(function (wp) {
    const { registerBlockType } = wp.blocks;
    const { useBlockProps, InspectorControls, RichText } = wp.blockEditor;
    const { PanelBody, SelectControl, TextControl, TextareaControl, ToggleControl, Button } = wp.components;
    const { Fragment } = wp.element;

    registerBlockType('agency-starter/faq', {
        edit: function (props) {
            const { attributes, setAttributes } = props;
            const { title, subtitle, content, faqs, blockWidth, allowMultiple, backgroundColor, padding } = attributes;

            const blockProps = useBlockProps({
                className: `as-faq as-spacing-${padding}`
            });

            const updateFaq = (index, field, value) => {
                const newFaqs = [...faqs];
                newFaqs[index] = { ...newFaqs[index], [field]: value };
                setAttributes({ faqs: newFaqs });
            };

            const addFaq = () => {
                setAttributes({
                    faqs: [...faqs, { question: 'New Question', answer: 'Answer here...' }]
                });
            };

            const removeFaq = (index) => {
                const newFaqs = faqs.filter((_, i) => i !== index);
                setAttributes({ faqs: newFaqs });
            };

            return Fragment(
                {},
                wp.element.createElement(
                    InspectorControls,
                    {},
                    wp.element.createElement(
                        PanelBody,
                        { title: 'Settings', initialOpen: true },
                        wp.element.createElement(SelectControl, {
                            label: 'Content Width',
                            value: blockWidth,
                            options: [
                                { label: 'Narrow', value: 'narrow' },
                                { label: 'Normal', value: 'normal' },
                                { label: 'Wide', value: 'wide' }
                            ],
                            onChange: (value) => setAttributes({ blockWidth: value })
                        }),
                        wp.element.createElement(ToggleControl, {
                            label: 'Allow Multiple Open',
                            checked: allowMultiple,
                            onChange: (value) => setAttributes({ allowMultiple: value })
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
                        { title: 'Questions', initialOpen: false },
                        faqs.map((faq, index) => wp.element.createElement(
                            'div',
                            { key: index, className: 'as-repeater-item' },
                            wp.element.createElement(
                                'div',
                                { className: 'as-repeater-item__header' },
                                wp.element.createElement('span', { className: 'as-repeater-item__title' }, `FAQ ${index + 1}`),
                                wp.element.createElement(Button, {
                                    isDestructive: true,
                                    isSmall: true,
                                    onClick: () => removeFaq(index)
                                }, 'Remove')
                            ),
                            wp.element.createElement(TextControl, {
                                label: 'Question',
                                value: faq.question,
                                onChange: (value) => updateFaq(index, 'question', value)
                            }),
                            wp.element.createElement(TextareaControl, {
                                label: 'Answer',
                                value: faq.answer,
                                onChange: (value) => updateFaq(index, 'answer', value)
                            })
                        )),
                        wp.element.createElement(Button, {
                            variant: 'secondary',
                            onClick: addFaq,
                            style: { marginTop: '10px' }
                        }, 'Add FAQ')
                    )
                ),
                wp.element.createElement(
                    'div',
                    blockProps,
                    wp.element.createElement(
                        'div',
                        { className: 'as-faq__header' },
                        wp.element.createElement(RichText, {
                            tagName: 'p',
                            className: 'as-subtitle',
                            value: subtitle,
                            onChange: (value) => setAttributes({ subtitle: value }),
                            placeholder: 'Subtitle...'
                        }),
                        wp.element.createElement(RichText, {
                            tagName: 'h2',
                            className: 'as-faq__title',
                            value: title,
                            onChange: (value) => setAttributes({ title: value }),
                            placeholder: 'Title...'
                        }),
                        wp.element.createElement(RichText, {
                            tagName: 'p',
                            className: 'as-faq__intro',
                            value: content,
                            onChange: (value) => setAttributes({ content: value }),
                            placeholder: 'Introduction...'
                        })
                    ),
                    wp.element.createElement(
                        'div',
                        { className: 'as-faq__list' },
                        faqs.map((faq, index) => wp.element.createElement(
                            'div',
                            { key: index, className: 'as-faq__item' },
                            wp.element.createElement(
                                'button',
                                { className: 'as-faq__question', type: 'button' },
                                wp.element.createElement('span', {}, faq.question),
                                wp.element.createElement('span', { className: 'as-faq__icon' }, '▼')
                            ),
                            wp.element.createElement(
                                'div',
                                { className: 'as-faq__answer' },
                                faq.answer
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
