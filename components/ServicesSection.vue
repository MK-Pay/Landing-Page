<template>
    <section id="services" class="py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div class="container mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                    Nossos
                    <span class="text-primary">Serviços</span>
                </h2>
                <p class="text-xl text-neutral-600 max-w-3xl mx-auto">
                    Soluções completas de pagamento para impulsionar seu negócio
                </p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div
                    v-for="(service, index) in services"
                    :key="index"
                    class="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-neutral-100"
                >
                    <div
                        class="bg-gradient-to-br from-primary to-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6"
                    >
                        <UIcon :name="service.icon" class="w-8 h-8 text-white" />
                    </div>

                    <h3 class="text-2xl font-bold text-neutral-900 mb-4">
                        {{ service.title }}
                    </h3>

                    <p class="text-neutral-600 leading-relaxed mb-6">
                        {{ service.description }}
                    </p>

                    <ul class="space-y-2">
                        <li
                            v-for="(feature, idx) in service.features"
                            :key="idx"
                            class="flex items-center gap-2 text-sm text-neutral-700"
                        >
                            <UIcon name="i-heroicons-check-circle" class="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span>{{ feature }}</span>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Additional Features -->
            <div class="mt-16 bg-white rounded-2xl p-8 shadow-lg">
                <h3 class="text-2xl font-bold text-neutral-900 mb-8 text-center">Recursos Adicionais</h3>
                <div class="grid md:grid-cols-4 gap-6">
                    <div v-for="(feature, index) in additionalFeatures" :key="index" class="text-center">
                        <div class="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <UIcon :name="feature.icon" class="w-8 h-8 text-primary" />
                        </div>
                        <h4 class="font-semibold text-neutral-900 mb-2">{{ feature.title }}</h4>
                        <p class="text-sm text-neutral-600">{{ feature.description }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const services = [
    {
        icon: 'i-heroicons-device-phone-mobile',
        title: 'PIX',
        description: 'Receba pagamentos instantâneos via PIX com aprovação em tempo real.',
        features: ['Aprovação instantânea', 'Disponível 24/7', 'Taxas reduzidas', 'QR Code dinâmico'],
    },
    {
        icon: 'i-heroicons-credit-card',
        title: 'Cartões',
        description: 'Aceite todas as bandeiras de cartão de crédito e débito.',
        features: ['Todas as bandeiras', 'Parcelamento flexível', 'Antifraude avançado', 'Checkout transparente'],
    },
    {
        icon: 'i-heroicons-document-text',
        title: 'Boleto',
        description: 'Emissão de boletos bancários com registro automático.',
        features: ['Registro automático', 'Diversos bancos', 'Desconto por antecipação', 'Notificações de pagamento'],
    },
    {
        icon: 'i-heroicons-arrow-path',
        title: 'Assinaturas',
        description: 'Gerencie cobranças recorrentes de forma automatizada.',
        features: ['Cobrança automática', 'Múltiplos planos', 'Gestão de inadimplência', 'Trial gratuito'],
    },
    {
        icon: 'i-heroicons-link',
        title: 'API Completa',
        description: 'Integração simples e documentação completa para desenvolvedores.',
        features: ['REST API', 'Webhooks', 'SDKs em várias linguagens', 'Sandbox para testes'],
    },
    {
        icon: 'i-heroicons-chart-bar-square',
        title: 'Dashboard',
        description: 'Acompanhe suas vendas em tempo real com relatórios detalhados.',
        features: ['Métricas em tempo real', 'Exportação de dados', 'Gráficos interativos', 'Conciliação bancária'],
    },
];

const additionalFeatures = [
    {
        icon: 'i-heroicons-shield-check',
        title: 'Antifraude',
        description: 'Proteção avançada contra fraudes',
    },
    {
        icon: 'i-heroicons-bell-alert',
        title: 'Notificações',
        description: 'Alertas em tempo real',
    },
    {
        icon: 'i-heroicons-arrow-trending-up',
        title: 'Split de Pagamento',
        description: 'Divisão automática de valores',
    },
    {
        icon: 'i-heroicons-clock',
        title: 'Antecipação',
        description: 'Receba seu dinheiro mais rápido',
    },
];
</script>
