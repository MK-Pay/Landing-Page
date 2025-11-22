<template>
    <header class="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b-2 border-green-200">
        <nav class="container mx-auto px-4 py-4">
            <div class="flex items-center justify-between">
                <!-- Logo -->
                <div class="flex items-center space-x-2">
                    <UIcon name="i-heroicons-credit-card" class="w-8 h-8 text-primary" />
                    <span class="text-2xl font-bold text-primary">MK-Pay</span>
                </div>

                <!-- Desktop Navigation -->
                <div class="hidden md:flex items-center space-x-8">
                    <a
                        v-for="item in navItems"
                        :key="item.name"
                        :href="item.href"
                        class="text-neutral-700 hover:text-primary transition-colors duration-200 font-medium"
                    >
                        {{ item.name }}
                    </a>
                </div>

                <ColorModeButton />

                <!-- CTA Button -->
                <div class="hidden md:block">
                    <UButton
                        size="lg"
                        color="primary"
                        variant="solid"
                        @click="scrollToSection('contact')"
                        class="cursor-pointer"
                    >
                        Começar Agora
                    </UButton>
                </div>

                <!-- Mobile Menu Button -->
                <UButton
                    class="md:hidden cursor-pointer"
                    color="primary"
                    variant="ghost"
                    icon="i-heroicons-bars-3"
                    @click="isMobileMenuOpen = !isMobileMenuOpen"
                />
            </div>

            <!-- Mobile Navigation -->
            <div v-if="isMobileMenuOpen" class="md:hidden mt-4 pb-4 space-y-4 animate-fade-in">
                <a
                    v-for="item in navItems"
                    :key="item.name"
                    :href="item.href"
                    class="block text-neutral-700 hover:text-white hover:bg-primary transition-colors duration-200 font-medium py-2 rounded px-3 hover:px-3.5"
                    @click="isMobileMenuOpen = false"
                >
                    {{ item.name }}
                </a>

                <ColorModeButton />

                <UButton
                    size="lg"
                    color="primary"
                    variant="solid"
                    block
                    @click="
                        scrollToSection('contact');
                        isMobileMenuOpen = false;
                    "
                >
                    Começar Agora
                </UButton>
            </div>
        </nav>
    </header>
</template>

<script setup lang="ts">
const isMobileMenuOpen = ref(false);

const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Serviços', href: '#services' },
    { name: 'Preços', href: '#pricing' },
    { name: 'Contato', href: '#contact' },
];

const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};
</script>
