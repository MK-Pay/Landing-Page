<template>
    <section id="pricing" class="py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div class="container mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                    Planos e
                    <span class="text-primary">Preços</span>
                </h2>
                <p class="text-xl text-neutral-600 max-w-3xl mx-auto">
                    Escolha o plano ideal para o seu negócio. Sem surpresas, sem taxas escondidas.
                </p>
            </div>

            <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <div
                    v-for="(plan, index) in plans"
                    :key="index"
                    :class="[
                        'rounded-2xl p-8 transition-all duration-300',
                        plan.featured
                            ? 'bg-gradient-to-br from-primary to-blue-600 text-white shadow-2xl scale-105 border-4 border-blue-400'
                            : 'bg-white shadow-lg hover:shadow-xl border border-neutral-200',
                    ]"
                >
                    <!-- Badge for Featured Plan -->
                    <div v-if="plan.featured" class="text-center mb-4">
                        <span class="bg-yellow-400 text-neutral-900 px-4 py-1 rounded-full text-sm font-semibold">
                            Mais Popular
                        </span>
                    </div>

                    <!-- Plan Name -->
                    <h3 :class="['text-2xl font-bold mb-2', plan.featured ? 'text-white' : 'text-neutral-900']">
                        {{ plan.name }}
                    </h3>

                    <!-- Plan Description -->
                    <p :class="['mb-6', plan.featured ? 'text-blue-100' : 'text-neutral-600']">
                        {{ plan.description }}
                    </p>

                    <!-- Price -->
                    <div class="mb-8">
                        <div class="flex items-baseline gap-2">
                            <span :class="['text-5xl font-bold', plan.featured ? 'text-white' : 'text-neutral-900']">
                                {{ plan.price }}
                            </span>
                            <span :class="['text-lg', plan.featured ? 'text-blue-100' : 'text-neutral-600']">
                                {{ plan.period }}
                            </span>
                        </div>
                        <p
                            v-if="plan.taxInfo"
                            :class="['text-sm mt-2', plan.featured ? 'text-blue-100' : 'text-neutral-500']"
                        >
                            {{ plan.taxInfo }}
                        </p>
                    </div>

                    <!-- Features List -->
                    <ul class="space-y-4 mb-8">
                        <li v-for="(feature, idx) in plan.features" :key="idx" class="flex items-start gap-3">
                            <UIcon
                                name="i-heroicons-check-circle-solid"
                                :class="[
                                    'w-6 h-6 flex-shrink-0 mt-0.5',
                                    plan.featured ? 'text-green-300' : 'text-green-500',
                                ]"
                            />
                            <span :class="[plan.featured ? 'text-white' : 'text-neutral-700']">
                                {{ feature }}
                            </span>
                        </li>
                    </ul>

                    <!-- CTA Button -->
                    <UButton
                        size="lg"
                        :color="plan.featured ? 'white' : 'primary'"
                        :variant="plan.featured ? 'solid' : 'outline'"
                        block
                        @click="scrollToContact"
                    >
                        {{ plan.cta }}
                    </UButton>
                </div>
            </div>

            <!-- Additional Info -->
            <div class="mt-16 text-center">
                <p class="text-neutral-600 mb-4">Todos os planos incluem suporte técnico e acesso completo à API</p>
                <div class="flex flex-wrap justify-center gap-6">
                    <div class="flex items-center gap-2">
                        <UIcon name="i-heroicons-shield-check" class="w-5 h-5 text-green-600" />
                        <span class="text-sm text-neutral-700">Sem fidelidade</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <UIcon name="i-heroicons-arrow-path" class="w-5 h-5 text-green-600" />
                        <span class="text-sm text-neutral-700">Cancele quando quiser</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <UIcon name="i-heroicons-bolt" class="w-5 h-5 text-green-600" />
                        <span class="text-sm text-neutral-700">Ativação imediata</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const plans = [
    {
        name: 'Starter',
        description: 'Ideal para pequenos negócios e startups',
        price: 'R$ 0',
        period: '/mês',
        taxInfo: '+ 3.99% por transação',
        featured: false,
        cta: 'Começar Grátis',
        features: [
            'Até R$ 10.000/mês em vendas',
            'PIX e Cartões',
            'Dashboard básico',
            'API de integração',
            'Suporte por email',
            'Checkout responsivo',
            'Relatórios mensais',
        ],
    },
    {
        name: 'Business',
        description: 'Para empresas em crescimento',
        price: 'R$ 99',
        period: '/mês',
        taxInfo: '+ 2.99% por transação',
        featured: true,
        cta: 'Assinar Agora',
        features: [
            'Vendas ilimitadas',
            'Todos os meios de pagamento',
            'Dashboard avançado',
            'API completa + Webhooks',
            'Suporte prioritário 24/7',
            'Split de pagamento',
            'Antifraude premium',
            'Relatórios personalizados',
            'Antecipação automática',
        ],
    },
    {
        name: 'Enterprise',
        description: 'Soluções customizadas para grandes volumes',
        price: 'Customizado',
        period: '',
        taxInfo: 'Taxas negociáveis',
        featured: false,
        cta: 'Falar com Vendas',
        features: [
            'Tudo do plano Business',
            'Gerente de conta dedicado',
            'SLA garantido',
            'Infraestrutura dedicada',
            'Integrações customizadas',
            'Consultoria especializada',
            'Treinamento da equipe',
            'Onboarding personalizado',
        ],
    },
];

const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};
</script>
