<template>
    <footer class="bg-neutral-900 text-white">
        <!-- Main Footer Content -->
        <div class="container mx-auto px-4 py-12">
            <div class="grid md:grid-cols-4 gap-8">
                <!-- Company Info -->
                <div class="space-y-4">
                    <div class="flex items-center space-x-2">
                        <UIcon name="i-heroicons-credit-card" class="w-8 h-8 text-primary" />
                        <span class="text-2xl font-bold">MK-Pay</span>
                    </div>
                    <p class="text-neutral-400">Gateway de pagamentos seguro e confiável para o seu negócio crescer.</p>
                    <!-- Social Media -->
                    <div class="flex gap-4 pt-4">
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="bg-neutral-800 text-primary hover:text-white hover:bg-primary px-2 py-2 rounded-lg transition-colors duration-200 border border-primary flex justify-around content-center align-center"
                            aria-label="Facebook"
                        >
                            <UIcon name="tabler-brand-facebook" class="w-5 h-5" />
                        </a>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="bg-neutral-800 text-primary hover:text-white hover:bg-primary px-2 py-2 rounded-lg transition-colors duration-200 border border-primary flex justify-around content-center align-center"
                            aria-label="Github"
                        >
                            <UIcon name="tabler-brand-github" class="w-5 h-5" />
                        </a>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="bg-neutral-800 text-primary hover:text-white hover:bg-primary px-2 py-2 rounded-lg transition-colors duration-200 border border-primary flex justify-around content-center align-center"
                            aria-label="Instagram"
                        >
                            <UIcon name="tabler-brand-instagram" class="w-5 h-5" />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="bg-neutral-800 text-primary hover:text-white hover:bg-primary px-2 py-2 rounded-lg transition-colors duration-200 border border-primary flex justify-around content-center align-center"
                            aria-label="LinkedIn"
                        >
                            <UIcon name="i-tabler-brand-linkedin" class="w-5 h-5" />
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="bg-neutral-800 text-primary hover:text-white hover:bg-primary px-2 py-2 rounded-lg transition-colors duration-200 border border-primary flex justify-around content-center align-center"
                            aria-label="Twitter"
                        >
                            <UIcon name="tabler-brand-twitter" class="w-5 h-5" />
                        </a>
                    </div>
                </div>

                <!-- Products -->
                <div>
                    <h3 class="text-lg font-semibold mb-4">Produtos</h3>
                    <ul class="space-y-3">
                        <li v-for="item in products" :key="item">
                            <a href="#" class="text-neutral-400 hover:text-primary transition-colors duration-200">
                                {{ item }}
                            </a>
                        </li>
                    </ul>
                </div>

                <!-- Company Links -->
                <div>
                    <h3 class="text-lg font-semibold mb-4">Empresa</h3>
                    <ul class="space-y-3">
                        <li v-for="item in companyLinks" :key="item">
                            <a href="#" class="text-neutral-400 hover:text-primary transition-colors duration-200">
                                {{ item }}
                            </a>
                        </li>
                    </ul>
                </div>

                <!-- Support -->
                <div>
                    <h3 class="text-lg font-semibold mb-4">Suporte</h3>
                    <ul class="space-y-3">
                        <li v-for="item in supportLinks" :key="item.label">
                            <a
                                :href="item.href"
                                class="text-neutral-400 hover:text-primary transition-colors duration-200"
                            >
                                {{ item.label }}
                            </a>
                        </li>
                    </ul>

                    <!-- Contact Badge -->
                    <div class="mt-6 bg-neutral-800 rounded-lg p-4">
                        <div class="flex items-center gap-2 mb-2">
                            <UIcon name="i-heroicons-chat-bubble-left-ellipsis" class="w-5 h-5 text-primary" />
                            <span class="font-semibold">Fale Conosco</span>
                        </div>
                        <p class="text-sm text-neutral-400">contato@mkpay.com.br</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Bottom Bar -->
        <div class="border-t border-neutral-800">
            <div class="container mx-auto mb-0 py-1 w-full flex justify-around content-center align-center">
                <ColorModeButton />
            </div>

            <div class="container mx-auto px-4 py-6">
                <div class="flex flex-col md:flex-row justify-between items-center gap-4">
                    <!-- Copyright -->
                    <p class="text-neutral-400 text-sm">© {{ currentYear }} MK-Pay. Todos os direitos reservados.</p>

                    <!-- Legal Links -->
                    <div class="flex flex-wrap gap-6 text-sm">
                        <a href="#" class="text-neutral-400 hover:text-primary transition-colors duration-200">
                            Política de Privacidade
                        </a>
                        <a href="#" class="text-neutral-400 hover:text-primary transition-colors duration-200">
                            Termos de Uso
                        </a>
                        <a href="#" class="text-neutral-400 hover:text-primary transition-colors duration-200">
                            Política de Cookies
                        </a>
                    </div>

                    <!-- Security Badges -->
                    <div class="flex items-center gap-3">
                        <div class="flex items-center gap-1 text-xs text-neutral-400">
                            <UIcon name="i-heroicons-shield-check" class="w-4 h-4 text-green-500" />
                            <span>SSL Seguro</span>
                        </div>
                        <div class="flex items-center gap-1 text-xs text-neutral-400">
                            <UIcon name="i-heroicons-lock-closed" class="w-4 h-4 text-green-500" />
                            <span>PCI DSS</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear();

const products = [
    'Gateway de Pagamentos',
    'API de Integração',
    'Checkout Transparente',
    'Link de Pagamento',
    'Assinaturas',
    'Split de Pagamento',
];

const companyLinks = ['Sobre Nós', 'Carreiras', 'Blog', 'Imprensa', 'Parceiros'];

const supportLinks = [
    { label: 'Central de Ajuda', href: '#' },
    { label: 'Documentação', href: '#' },
    { label: 'Status do Sistema', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Contato', href: '#contact' },
];
</script>
