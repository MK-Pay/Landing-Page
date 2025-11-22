# Guia de Resolução de Problemas - MK-Pay Landing Page

## Problema: Componentes não sendo resolvidos

Se você receber erros como:
```
WARN  [Vue warn]: Failed to resolve component: AppHeader
WARN  [Vue warn]: Failed to resolve component: HeroSection
```

### Solução Rápida (Funciona em 99% dos casos)

1. **Pare o servidor** (pressione `Ctrl+C`)

2. **Execute o seguinte comando**:
```bash
rm -rf .nuxt .output && npm run dev
```

Pronto! O servidor será reiniciado com o cache limpo.

### Explicação

O Nuxt faz auto-importação de componentes, mas quando você cria novos componentes enquanto o servidor está rodando, às vezes o cache não é atualizado. Limpar a pasta `.nuxt` força o Nuxt a reprocessar todos os componentes e detectá-los corretamente.

### Se o problema persistir

Se após limpar o cache e reiniciar ainda houver problemas, tente:

```bash
# 1. Para completamente
pkill -f "npm run dev"

# 2. Limpe todas as caches
rm -rf .nuxt .output node_modules/.vite

# 3. Reinstale as dependências
npm install

# 4. Reinicie
npm run dev
```

### Verificando se está funcionando

Quando tudo está certo, você verá:
- ✅ Nenhum aviso sobre componentes não resolvidos
- ✅ A página carrega sem erros
- ✅ Todos os componentes são renderizados (Header, Hero, Services, etc.)

### Configuração Verificada

Já foram feitas as seguintes configurações para garantir que o Nuxt detecte os componentes:

- ✅ Adicionado `components` config no `nuxt.config.ts`
- ✅ Adicionado `alias` config no `nuxt.config.ts`
- ✅ Todos os componentes estão em `components/` (convenção do Nuxt)
- ✅ Todos os componentes têm `<script setup lang="ts">`
- ✅ O `app.vue` está usando os componentes corretamente

### Estrutura dos Componentes

```
components/
├── AppHeader.vue           ✅
├── HeroSection.vue         ✅
├── AboutSection.vue        ✅
├── ServicesSection.vue     ✅
├── TestimonialsSection.vue ✅
├── PricingSection.vue      ✅
├── ContactSection.vue      ✅
└── AppFooter.vue           ✅
```

Todos com `<script setup lang="ts">` ✅

## Outros Problemas Possíveis

### Porta 3000 em uso

Se receber erro de porta em uso:
```bash
npm run dev -- --port 3001
```

### TypeScript com erros

Se houver erros de TypeScript, execute:
```bash
npm run dev -- --force
```

### Build falha

```bash
npm run build
```

Se falhar, tente:
```bash
rm -rf .nuxt .output && npm run build
```

---

**Última atualização**: 22/11/2025
**Versão do Nuxt**: 4.2.1
**Versão do Vue**: 3.5.24
