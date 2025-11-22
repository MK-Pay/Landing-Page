<template>
    <section id="home" class="pt-32 pb-20 px-4 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div class="container mx-auto">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <!-- Left Column - Text Content -->
                <div class="space-y-8 animate-fade-in-up">
                    <h1 class="text-5xl md:text-6xl font-bold text-neutral-900 leading-tight">
                        Pagamentos
                        <span class="text-primary">Seguros</span>
                        e
                        <span class="text-primary">Rápidos</span>
                        para seu Negócio
                    </h1>

                    <p class="text-xl text-neutral-600 leading-relaxed">
                        A solução completa de gateway de pagamentos que você precisa. Aceite PIX, cartões de crédito e
                        débito com as melhores taxas do mercado.
                    </p>

                    <div class="flex flex-col sm:flex-row gap-4">
                        <UButton
                            size="xl"
                            color="primary"
                            variant="solid"
                            icon="i-heroicons-rocket-launch"
                            @click="scrollToSection('contact')"
                        >
                            Criar Conta Grátis
                        </UButton>

                        <UButton size="xl" color="neutral" variant="outline" icon="i-heroicons-play-circle">
                            Ver Demonstração
                        </UButton>
                    </div>

                    <!-- Trust Badges -->
                    <div class="flex flex-wrap items-center gap-6 pt-8 border-t border-neutral-200">
                        <div class="flex items-center gap-2">
                            <UIcon name="i-heroicons-shield-check" class="w-6 h-6 text-green-600" />
                            <span class="text-sm text-neutral-600">Certificação PCI-DSS</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <UIcon name="i-heroicons-lock-closed" class="w-6 h-6 text-green-600" />
                            <span class="text-sm text-neutral-600">Criptografia 256-bit</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <UIcon name="i-heroicons-check-badge" class="w-6 h-6 text-green-600" />
                            <span class="text-sm text-neutral-600">99.9% Uptime</span>
                        </div>
                    </div>
                </div>

                <!-- Right Column - Visual -->
                <div class="relative animate-fade-in">
                    <div
                        class="bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300"
                    >
                        <div class="bg-white rounded-xl p-6 space-y-4">
                            <!-- Payment Card Mockup -->
                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-3">
                                    <UIcon name="i-heroicons-credit-card" class="w-8 h-8 text-primary" />
                                    <div>
                                        <p class="text-sm text-neutral-500">Total processado hoje</p>
                                        <p class="text-2xl font-bold text-neutral-900">R$ 127.450,00</p>
                                    </div>
                                </div>
                            </div>

                            <div class="space-y-3 pt-4">
                                <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                                    <div class="flex items-center gap-2">
                                        <UIcon name="i-heroicons-arrow-trending-up" class="w-5 h-5 text-green-600" />
                                        <span class="text-sm text-neutral-700">PIX Aprovado</span>
                                    </div>
                                    <span class="text-sm font-semibold text-green-600">R$ 1.250,00</span>
                                </div>

                                <div class="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                                    <div class="flex items-center gap-2">
                                        <UIcon name="i-heroicons-credit-card" class="w-5 h-5 text-blue-600" />
                                        <span class="text-sm text-neutral-700">Cartão Processado</span>
                                    </div>
                                    <span class="text-sm font-semibold text-blue-600">R$ 3.890,00</span>
                                </div>

                                <div class="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                                    <div class="flex items-center gap-2">
                                        <UIcon name="i-heroicons-banknotes" class="w-5 h-5 text-purple-600" />
                                        <span class="text-sm text-neutral-700">Boleto Gerado</span>
                                    </div>
                                    <span class="text-sm font-semibold text-purple-600">R$ 2.100,00</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Floating Elements -->
                    <div
                        class="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
                    >
                        +1.5k transações/dia
                    </div>
                    <div
                        class="absolute -bottom-4 -left-4 bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
                    >
                        Taxa a partir de 1.99%
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};
</script>
