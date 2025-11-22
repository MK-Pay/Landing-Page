<template>
    <section id="contact" class="py-20 px-4 bg-white">
        <div class="container mx-auto max-w-4xl">
            <div class="text-center mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                    Entre em
                    <span class="text-primary">Contato</span>
                </h2>
                <p class="text-xl text-neutral-600">Tem dúvidas? Nossa equipe está pronta para ajudar você</p>
            </div>

            <div class="grid md:grid-cols-2 gap-12">
                <!-- Contact Form -->
                <div class="bg-linear-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
                    <h3 class="text-2xl font-bold text-neutral-900 mb-6">Envie uma Mensagem</h3>

                    <form @submit.prevent="handleSubmit" class="space-y-6">
                        <!-- Name Field -->
                        <div>
                            <label for="name" class="block text-sm font-medium text-neutral-700 mb-2">
                                Nome Completo *
                            </label>
                            <UInput
                                id="name"
                                v-model="formData.name"
                                type="text"
                                placeholder="Seu nome"
                                size="lg"
                                :required="true"
                                :disabled="isSubmitting"
                                class="w-full"
                            />
                        </div>

                        <!-- Email Field -->
                        <div>
                            <label for="email" class="block text-sm font-medium text-neutral-700 mb-2">E-mail *</label>
                            <UInput
                                id="email"
                                v-model="formData.email"
                                type="email"
                                placeholder="seu@email.com"
                                size="lg"
                                :required="true"
                                :disabled="isSubmitting"
                                class="w-full"
                            />
                        </div>

                        <!-- Phone Field -->
                        <div>
                            <label for="phone" class="block text-sm font-medium text-neutral-700 mb-2">Telefone</label>
                            <UInput
                                id="phone"
                                v-model="formData.phone"
                                type="tel"
                                placeholder="(00) 00000-0000"
                                size="lg"
                                :disabled="isSubmitting"
                                class="w-full"
                            />
                        </div>

                        <!-- Message Field -->
                        <div>
                            <label for="message" class="block text-sm font-medium text-neutral-700 mb-2">
                                Mensagem *
                            </label>
                            <UTextarea
                                id="message"
                                v-model="formData.message"
                                placeholder="Como podemos ajudar?"
                                :rows="5"
                                size="lg"
                                :required="true"
                                :disabled="isSubmitting"
                                class="w-full"
                            />
                        </div>

                        <!-- Submit Button -->
                        <UButton
                            type="submit"
                            size="lg"
                            color="primary"
                            variant="solid"
                            block
                            :loading="isSubmitting"
                            :disabled="isSubmitting"
                            class="w-full"
                        >
                            {{ isSubmitting ? 'Enviando...' : 'Enviar Mensagem' }}
                        </UButton>

                        <!-- Success Message -->
                        <div
                            v-if="submitSuccess"
                            class="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3"
                        >
                            <UIcon name="i-heroicons-check-circle" class="w-6 h-6 text-green-600" />
                            <p class="text-green-700">Mensagem enviada com sucesso! Entraremos em contato em breve.</p>
                        </div>
                    </form>
                </div>

                <!-- Contact Information -->
                <div class="space-y-8">
                    <div>
                        <h3 class="text-2xl font-bold text-neutral-900 mb-6">Informações de Contato</h3>
                        <div class="space-y-6">
                            <!-- Email -->
                            <div class="flex items-start gap-4">
                                <div class="bg-blue-100 p-3 rounded-lg">
                                    <UIcon name="i-heroicons-envelope" class="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p class="font-semibold text-neutral-900">E-mail</p>
                                    <a
                                        href="mailto:contato@mkpay.com.br"
                                        class="text-neutral-600 hover:text-primary transition-colors"
                                    >
                                        contato@mkpay.com.br
                                    </a>
                                </div>
                            </div>

                            <!-- Phone -->
                            <div class="flex items-start gap-4">
                                <div class="bg-blue-100 p-3 rounded-lg">
                                    <UIcon name="i-heroicons-phone" class="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p class="font-semibold text-neutral-900">Telefone</p>
                                    <a
                                        href="tel:+5511999999999"
                                        class="text-neutral-600 hover:text-primary transition-colors"
                                    >
                                        (11) 99999-9999
                                    </a>
                                </div>
                            </div>

                            <!-- Address -->
                            <div class="flex items-start gap-4">
                                <div class="bg-blue-100 p-3 rounded-lg">
                                    <UIcon name="i-heroicons-map-pin" class="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p class="font-semibold text-neutral-900">Endereço</p>
                                    <p class="text-neutral-600">
                                        Av. Paulista, 1000
                                        <br />
                                        São Paulo - SP, 01310-100
                                    </p>
                                </div>
                            </div>

                            <!-- Business Hours -->
                            <div class="flex items-start gap-4">
                                <div class="bg-blue-100 p-3 rounded-lg">
                                    <UIcon name="i-heroicons-clock" class="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p class="font-semibold text-neutral-900">Horário de Atendimento</p>
                                    <p class="text-neutral-600">
                                        Segunda a Sexta: 9h - 18h
                                        <br />
                                        Sábado: 9h - 13h
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- FAQ Quick Links -->
                    <div class="bg-linear-to-br from-primary to-blue-600 rounded-2xl p-8 text-white">
                        <h4 class="text-xl font-bold mb-4">Precisa de Ajuda Rápida?</h4>
                        <p class="text-blue-100 mb-4">
                            Confira nossa central de ajuda com respostas para as perguntas mais frequentes.
                        </p>
                        <UButton color="white" variant="solid" size="lg" icon="i-heroicons-question-mark-circle">
                            Acessar FAQ
                        </UButton>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const formData = ref({
    name: '',
    email: '',
    phone: '',
    message: '',
});

const isSubmitting = ref(false);
const submitSuccess = ref(false);

const handleSubmit = async () => {
    isSubmitting.value = true;
    submitSuccess.value = false;

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In a real application, you would send the data to your backend here
    console.log('Form submitted:', formData.value);

    isSubmitting.value = false;
    submitSuccess.value = true;

    // Reset form after 3 seconds
    setTimeout(() => {
        formData.value = {
            name: '',
            email: '',
            phone: '',
            message: '',
        };
        submitSuccess.value = false;
    }, 3000);
};
</script>
