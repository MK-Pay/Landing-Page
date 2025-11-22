# Guia de Início Rápido - MK-Pay Landing Page

## 🚀 Primeira Execução (Resolvendo o Erro de Componentes)

Se você viu erros sobre componentes não encontrados, siga estes passos:

### Passo 1: Pare o servidor
```bash
# Pressione Ctrl+C no terminal onde está rodando npm run dev
```

### Passo 2: Limpe o cache do Nuxt
```bash
rm -rf .nuxt .output
```

### Passo 3: Reinicie o servidor
```bash
npm run dev
```

**Pronto!** 🎉

O servidor deve estar rodando em `http://localhost:3000` sem erros.

---

## ✅ Checklist de Configuração

Quando tudo está funcionando, você verá:

- ✅ Nenhum aviso sobre componentes não resolvidos
- ✅ Header com logo e navegação
- ✅ Hero section com botões
- ✅ Página responsiva
- ✅ Estilos Tailwind aplicados
- ✅ Ícones da Nuxt UI visíveis

---

## 🛠️ Comandos Principais

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Gerar estática
npm generate
```

---

## 📂 Estrutura de Componentes

Todos os 8 componentes da landing page estão em `components/`:

```
components/
├── AppHeader.vue           - Cabeçalho com navegação
├── HeroSection.vue         - Seção principal
├── AboutSection.vue        - Sobre a empresa
├── ServicesSection.vue     - Serviços oferecidos
├── TestimonialsSection.vue - Depoimentos
├── PricingSection.vue      - Tabela de preços
├── ContactSection.vue      - Formulário e contato
└── AppFooter.vue           - Rodapé
```

Todos são auto-importados pelo Nuxt automaticamente.

---

## 🔧 Se Algo Não Funcionar

Há 3 níveis de limpeza:

### Nível 1 (Rápido - 10 segundos)
```bash
rm -rf .nuxt && npm run dev
```

### Nível 2 (Médio - 30 segundos)
```bash
rm -rf .nuxt .output && npm run dev
```

### Nível 3 (Completo - 2 minutos)
```bash
rm -rf .nuxt .output node_modules/.vite
npm install
npm run dev
```

---

## 📝 Personalizando a Landing Page

### Editar Textos
Todos os textos estão diretamente nos componentes em `components/`.

**Exemplo**: Para mudar o título principal, edite `components/HeroSection.vue`.

### Alterar Cores
Edite o arquivo `app.config.ts`:

```typescript
export default defineAppConfig({
    ui: {
        colors: {
            primary: 'blue',   // Mude a cor primária
            neutral: 'slate'   // Mude a cor neutra
        }
    }
})
```

### Adicionar Google Analytics
Em `plugins/analytics.client.ts`, substitua `GA_MEASUREMENT_ID` pelo seu ID real.

---

## 🌐 Deploy

Pronto para publicar? Consulte:
- [Vercel](https://vercel.com/docs) (recomendado para Nuxt)
- [Netlify](https://www.netlify.com/)
- Seu servidor próprio

### Comando de Build
```bash
npm run build
```

Isso gera os arquivos otimizados em `.output/`.

---

## 📞 Suporte

Consulte [TROUBLESHOOTING.md](TROUBLESHOOTING.md) para problemas comuns.

---

**Versão**: 1.0.0
**Última atualização**: 22/11/2025
