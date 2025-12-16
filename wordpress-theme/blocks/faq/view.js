/**
 * FAQ Block - Frontend Script
 */
(function () {
    document.addEventListener('DOMContentLoaded', function () {
        const faqBlocks = document.querySelectorAll('.wp-block-agency-starter-faq');

        faqBlocks.forEach(function (block) {
            const allowMultiple = block.dataset.allowMultiple === 'true';
            const items = block.querySelectorAll('[data-faq-item]');

            items.forEach(function (item) {
                const button = item.querySelector('.as-faq__question');
                const answer = item.querySelector('.as-faq__answer');

                if (button && answer) {
                    button.addEventListener('click', function () {
                        const isOpen = item.classList.contains('is-open');

                        // Close others if not allowing multiple
                        if (!allowMultiple && !isOpen) {
                            items.forEach(function (otherItem) {
                                otherItem.classList.remove('is-open');
                                const otherButton = otherItem.querySelector('.as-faq__question');
                                if (otherButton) {
                                    otherButton.setAttribute('aria-expanded', 'false');
                                }
                            });
                        }

                        // Toggle current
                        item.classList.toggle('is-open');
                        button.setAttribute('aria-expanded', !isOpen);
                    });
                }
            });
        });
    });
})();
