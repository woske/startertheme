/**
 * Process Block - Editor Script
 */
(function (wp) {
    const { registerBlockType } = wp.blocks;
    const { useBlockProps, InspectorControls, RichText } = wp.blockEditor;
    const { PanelBody, SelectControl, TextControl, TextareaControl, Button } = wp.components;
    const { Fragment } = wp.element;

    registerBlockType('agency-starter/process', {
        edit: function (props) {
            const { attributes, setAttributes } = props;
            const { title, subtitle, content, steps, layout, backgroundColor, padding } = attributes;

            const blockProps = useBlockProps({
                className: `as-process-block as-spacing-${padding}`
            });

            const updateStep = (index, field, value) => {
                const newSteps = [...steps];
                newSteps[index] = { ...newSteps[index], [field]: value };
                setAttributes({ steps: newSteps });
            };

            const addStep = () => {
                const num = steps.length + 1;
                setAttributes({
                    steps: [...steps, { number: String(num), title: 'New Step', description: 'Step description' }]
                });
            };

            const removeStep = (index) => {
                const newSteps = steps.filter((_, i) => i !== index);
                setAttributes({ steps: newSteps });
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
                            label: 'Style',
                            value: layout,
                            options: [
                                { label: 'Vertical Timeline', value: 'vertical' },
                                { label: 'Horizontal Steps', value: 'horizontal' }
                            ],
                            onChange: (value) => setAttributes({ layout: value })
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
                        { title: 'Steps', initialOpen: false },
                        steps.map((step, index) => wp.element.createElement(
                            'div',
                            { key: index, className: 'as-repeater-item' },
                            wp.element.createElement(
                                'div',
                                { className: 'as-repeater-item__header' },
                                wp.element.createElement('span', { className: 'as-repeater-item__title' }, `Step ${index + 1}`),
                                wp.element.createElement(Button, {
                                    isDestructive: true,
                                    isSmall: true,
                                    onClick: () => removeStep(index)
                                }, 'Remove')
                            ),
                            wp.element.createElement(TextControl, {
                                label: 'Number/Label',
                                value: step.number,
                                onChange: (value) => updateStep(index, 'number', value)
                            }),
                            wp.element.createElement(TextControl, {
                                label: 'Title',
                                value: step.title,
                                onChange: (value) => updateStep(index, 'title', value)
                            }),
                            wp.element.createElement(TextareaControl, {
                                label: 'Description',
                                value: step.description,
                                onChange: (value) => updateStep(index, 'description', value)
                            })
                        )),
                        wp.element.createElement(Button, {
                            variant: 'secondary',
                            onClick: addStep,
                            style: { marginTop: '10px' }
                        }, 'Add Step')
                    )
                ),
                wp.element.createElement(
                    'div',
                    blockProps,
                    wp.element.createElement(
                        'div',
                        { className: 'as-process__header' },
                        wp.element.createElement(RichText, {
                            tagName: 'p',
                            className: 'as-subtitle',
                            value: subtitle,
                            onChange: (value) => setAttributes({ subtitle: value }),
                            placeholder: 'Subtitle...'
                        }),
                        wp.element.createElement(RichText, {
                            tagName: 'h2',
                            className: 'as-process__title',
                            value: title,
                            onChange: (value) => setAttributes({ title: value }),
                            placeholder: 'Title...'
                        }),
                        wp.element.createElement(RichText, {
                            tagName: 'p',
                            className: 'as-process__intro',
                            value: content,
                            onChange: (value) => setAttributes({ content: value }),
                            placeholder: 'Introduction...'
                        })
                    ),
                    wp.element.createElement(
                        'div',
                        { className: `as-process as-process--${layout}` },
                        steps.map((step, index) => wp.element.createElement(
                            'div',
                            { key: index, className: 'as-process-step' },
                            wp.element.createElement('div', { className: 'as-process-step__number' }, step.number),
                            wp.element.createElement(
                                'div',
                                { className: 'as-process-step__content' },
                                wp.element.createElement('h3', { className: 'as-process-step__title' }, step.title),
                                wp.element.createElement('p', { className: 'as-process-step__text' }, step.description)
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
