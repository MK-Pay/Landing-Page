<template>
    <section id="about" class="py-20 px-4 bg-white">
        <div class="container mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                    Sobre a
                    <span class="text-primary">MK-Pay</span>
                </h2>
                <p class="text-xl text-neutral-600 max-w-3xl mx-auto">
                    Transformando a forma como empresas processam pagamentos online
                </p>
            </div>

            <div class="grid md:grid-cols-2 gap-12 items-center">
                <!-- Left Column - Image/Illustration -->
                <div class="relative">
                    <div
                        class="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8 h-96 flex items-center justify-center"
                    >
                        <div class="text-center space-y-6">
                            <UIcon name="i-heroicons-building-office-2" class="w-32 h-32 text-primary mx-auto" />
                            <p class="text-lg font-semibold text-neutral-700">Fundada em 2024</p>
                        </div>
                    </div>
                </div>

                <!-- Right Column - Content -->
                <div class="space-y-6">
                    <p class="text-lg text-neutral-700 leading-relaxed">
                        A MK-Pay nasceu com a missão de democratizar o acesso a soluções de pagamento de alta qualidade
                        para empresas de todos os tamanhos. Oferecemos um gateway de pagamentos moderno, seguro e fácil
                        de integrar.
                    </p>

                    <p class="text-lg text-neutral-700 leading-relaxed">
                        Nossa tecnologia de ponta garante transações rápidas e seguras, enquanto nosso suporte
                        especializado está sempre pronto para ajudar seu negócio a crescer.
                    </p>

                    <!-- Values -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                        <div class="flex items-start gap-3">
                            <div class="bg-blue-100 p-2 rounded-lg">
                                <UIcon name="i-heroicons-shield-check" class="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 class="font-semibold text-neutral-900 mb-1">Segurança</h3>
                                <p class="text-sm text-neutral-600">Proteção máxima para seus dados e transações</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-3">
                            <div class="bg-blue-100 p-2 rounded-lg">
                                <UIcon name="i-heroicons-bolt" class="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 class="font-semibold text-neutral-900 mb-1">Agilidade</h3>
                                <p class="text-sm text-neutral-600">Processamento instantâneo de pagamentos</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-3">
                            <div class="bg-blue-100 p-2 rounded-lg">
                                <UIcon name="i-heroicons-users" class="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 class="font-semibold text-neutral-900 mb-1">Suporte</h3>
                                <p class="text-sm text-neutral-600">Equipe dedicada disponível 24/7</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-3">
                            <div class="bg-blue-100 p-2 rounded-lg">
                                <UIcon name="i-heroicons-chart-bar" class="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 class="font-semibold text-neutral-900 mb-1">Transparência</h3>
                                <p class="text-sm text-neutral-600">Relatórios detalhados em tempo real</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
// Component logic here
</script>
