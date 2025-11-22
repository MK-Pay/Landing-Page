<template>
    <section id="testimonials" class="py-20 px-4 bg-white">
        <div class="container mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                    O que Nossos
                    <span class="text-primary">Clientes</span>
                    Dizem
                </h2>
                <p class="text-xl text-neutral-600 max-w-3xl mx-auto">
                    Empresas que confiam na MK-Pay para processar seus pagamentos
                </p>
            </div>

            <div class="grid md:grid-cols-3 gap-8">
                <div
                    v-for="(testimonial, index) in testimonials"
                    :key="index"
                    class="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-100"
                >
                    <!-- Stars Rating -->
                    <div class="flex gap-1 mb-4">
                        <UIcon
                            v-for="star in 5"
                            :key="star"
                            name="i-heroicons-star-solid"
                            class="w-5 h-5 text-yellow-400"
                        />
                    </div>

                    <!-- Testimonial Text -->
                    <p class="text-neutral-700 leading-relaxed mb-6 italic">"{{ testimonial.text }}"</p>

                    <!-- Author Info -->
                    <div class="flex items-center gap-4 pt-6 border-t border-neutral-200">
                        <div
                            class="bg-gradient-to-br from-primary to-blue-600 w-12 h-12 rounded-full flex items-center justify-center"
                        >
                            <span class="text-white font-bold text-lg">
                                {{ testimonial.name.charAt(0) }}
                            </span>
                        </div>
                        <div>
                            <p class="font-semibold text-neutral-900">{{ testimonial.name }}</p>
                            <p class="text-sm text-neutral-600">{{ testimonial.position }}</p>
                            <p class="text-sm text-neutral-500">{{ testimonial.company }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Stats Section -->
            <div class="mt-20 bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-12 text-white">
                <div class="grid md:grid-cols-4 gap-8">
                    <div v-for="(stat, index) in stats" :key="index" class="text-center">
                        <p class="text-5xl font-bold mb-2">{{ stat.value }}</p>
                        <p class="text-blue-100">{{ stat.label }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const testimonials = [
    {
        text: 'A integração foi extremamente simples e o suporte técnico é excepcional. Conseguimos reduzir nossas taxas em 30% migrando para a MK-Pay.',
        name: 'Carlos Silva',
        position: 'CEO',
        company: 'TechCommerce Brasil',
    },
    {
        text: 'O dashboard é intuitivo e os relatórios em tempo real nos ajudam a tomar decisões mais rápidas. Recomendo para qualquer e-commerce.',
        name: 'Mariana Santos',
        position: 'Diretora Financeira',
        company: 'Fashion Store Online',
    },
    {
        text: 'Processamos mais de 10 mil transações por mês e nunca tivemos problemas. A estabilidade e segurança são impecáveis.',
        name: 'Roberto Oliveira',
        position: 'CTO',
        company: 'Marketplace Plus',
    },
];

const stats = [
    { value: '10K+', label: 'Clientes Ativos' },
    { value: '500M+', label: 'Transações Processadas' },
    { value: '99.9%', label: 'Uptime Garantido' },
    { value: '24/7', label: 'Suporte Disponível' },
];
</script>
