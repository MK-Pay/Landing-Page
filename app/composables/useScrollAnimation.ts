import { onMounted, onUnmounted } from 'vue';

export const useScrollAnimation = () => {
    const observer = ref<IntersectionObserver | null>(null);

    const initScrollAnimations = () => {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1,
        };

        observer.value = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in-up');
                }
            });
        }, options);

        // Observe all sections
        const sections = document.querySelectorAll('section');
        sections.forEach((section) => {
            if (observer.value) {
                observer.value.observe(section);
            }
        });
    };

    onMounted(() => {
        initScrollAnimations();
    });

    onUnmounted(() => {
        if (observer.value) {
            observer.value.disconnect();
        }
    });

    return {
        initScrollAnimations,
    };
};
