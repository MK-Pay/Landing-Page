# MK-Pay Landing Page

Landing page moderna e responsiva para gateway de pagamentos, desenvolvida com Nuxt 4, Vue 3 (Composition API) e TailwindCSS.

## ⚠️ Se você receber erros de componentes não encontrados

Se ao executar `npm run dev` receber erros como:
```
WARN [Vue warn]: Failed to resolve component: AppHeader
```

**Solução rápida** (funciona em 99% dos casos):
```bash
rm -rf .nuxt .output && npm run dev
```

Ou use o script:
```bash
bash restart.sh
```

Para mais detalhes, consulte [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

## Características

### Design System
- ✨ Design focado em conversão e vendas
- 🎨 Nuxt UI para componentes prontos e acessíveis
- 📱 Totalmente responsivo
- 🎭 Animações suaves ao scroll
- 🌈 Cores que transmitem confiança e segurança

### Seções Implementadas

1. **Header**: Logo, navegação e botão CTA
2. **Hero Section**: Título chamativo, descrição e call-to-action
3. **Sobre Nós**: Apresentação da empresa e valores
4. **Serviços**: Principais funcionalidades com ícones
5. **Depoimentos**: Feedback de clientes satisfeitos
6. **Preços**: Tabela de planos clara e objetiva
7. **Contato**: Formulário completo e informações
8. **Footer**: Links úteis e redes sociais

### Recursos Técnicos

- 🚀 SEO otimizado
- 📊 Google Analytics integrado
- ♿ Acessibilidade (WCAG)
- ⚡ Performance otimizada
- 🔒 Boas práticas de segurança
- 📝 Código documentado

## Tecnologias

- **Nuxt 4**: Framework Vue.js full-stack
- **Vue 3**: Composition API
- **Nuxt UI**: Sistema de componentes
- **TailwindCSS**: Estilização utilitária
- **TypeScript**: Tipagem estática

## Instalação

Instale as dependências:

```bash
npm install
```

## Desenvolvimento

Inicie o servidor de desenvolvimento em `http://localhost:3000`:

```bash
npm run dev
```

## Build para Produção

Compile a aplicação para produção:

```bash
npm run build
```

Visualize a versão de produção localmente:

```bash
npm run preview
```

## Estrutura do Projeto

```
landing-page/
├── app/
│   └── app.vue              # Componente principal
├── assets/
│   └── css/
│       └── main.css         # Estilos globais e animações
├── components/
│   ├── AppHeader.vue        # Cabeçalho
│   ├── HeroSection.vue      # Seção hero
│   ├── AboutSection.vue     # Sobre nós
│   ├── ServicesSection.vue  # Serviços
│   ├── TestimonialsSection.vue  # Depoimentos
│   ├── PricingSection.vue   # Preços
│   ├── ContactSection.vue   # Contato
│   └── AppFooter.vue        # Rodapé
├── composables/
│   └── useScrollAnimation.ts  # Hook de animações
├── plugins/
│   └── analytics.client.ts   # Google Analytics
├── public/
│   └── robots.txt           # SEO
├── app.config.ts            # Configuração do Nuxt UI
└── nuxt.config.ts           # Configuração do Nuxt
```

## Personalização

### Cores
Edite `app.config.ts` para alterar o tema de cores:

```typescript
export default defineAppConfig({
    ui: {
        colors: {
            primary: 'blue',
            neutral: 'slate'
        }
    }
})
```

### Conteúdo
Os textos e dados estão definidos diretamente nos componentes. Edite os arquivos em `components/` para personalizar.

### Google Analytics
Substitua `GA_MEASUREMENT_ID` em `plugins/analytics.client.ts` pelo seu ID de medição.

## Performance

- Compressão de assets habilitada
- Minificação automática
- Otimização de payload
- DNS prefetch configurado
- Preconnect para recursos externos

## Acessibilidade

- Atributos ARIA implementados
- Navegação por teclado
- Contraste de cores adequado
- Textos alternativos para ícones
- Lang attribute configurado

## Deploy

Consulte a [documentação de deploy do Nuxt](https://nuxt.com/docs/getting-started/deployment) para instruções específicas da sua plataforma de hospedagem.

## Licença

Projeto desenvolvido para MK-Pay.
