// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    css: ['~/assets/css/main.css'],

    modules: ['@nuxt/ui', '@nuxtjs/color-mode'],

    components: {
        dirs: ['~/components'],
    },

    // alias: {
    //     '@': '/',
    //     '~': '/',
    // },

    app: {
        head: {
            title: 'MK-Pay - Gateway de Pagamentos',
            htmlAttrs: {
                lang: 'pt-BR',
            },
            meta: [
                { charset: 'utf-8' },
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                {
                    name: 'description',
                    content:
                        'Soluções completas de pagamento online para o seu negócio. Gateway de pagamentos seguro, rápido e confiável.',
                },
                {
                    name: 'keywords',
                    content: 'gateway de pagamentos, pagamentos online, e-commerce, checkout, PIX, cartão de crédito',
                },
                { property: 'og:title', content: 'MK-Pay - Gateway de Pagamentos' },
                { property: 'og:description', content: 'Soluções completas de pagamento online para o seu negócio' },
                { property: 'og:type', content: 'website' },
                { name: 'theme-color', content: '#2563eb' },
                { name: 'format-detection', content: 'telephone=no' },
            ],
            link: [
                { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
                { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
                { rel: 'dns-prefetch', href: 'https://www.google-analytics.com' },
            ],
        },
    },

    // Performance optimization
    experimental: {
        payloadExtraction: true,
        renderJsonPayloads: true,
    },

    // Build optimization
    nitro: {
        compressPublicAssets: true,
        minify: true,
    },
    ui: {
        colorMode: false,
    },
    /* https://color-mode.nuxtjs.org/usage/configuration */
    colorMode: {
        preference: 'light', // default value of $colorMode.preference
        fallback: 'light', // fallback value if not system preference found
        globalName: '__NUXT_COLOR_MODE__',
        componentName: 'ColorScheme',
        classPrefix: '',
        classSuffix: '',
        storage: 'cookie', // 'localStorage' or 'sessionStorage' or 'cookie'
        storageKey: 'nuxt-color-mode',
    },
});
