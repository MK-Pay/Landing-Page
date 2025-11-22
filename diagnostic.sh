#!/bin/bash

echo "=== Diagnóstico MK-Pay Landing Page ==="
echo ""

# Verificar Node.js
echo "✓ Verificando Node.js..."
node --version
npm --version
echo ""

# Verificar estrutura de diretórios
echo "✓ Verificando estrutura de diretórios..."
test -d components && echo "  - components/ ✓" || echo "  - components/ ✗"
test -d plugins && echo "  - plugins/ ✓" || echo "  - plugins/ ✗"
test -d composables && echo "  - composables/ ✓" || echo "  - composables/ ✗"
test -f app/app.vue && echo "  - app/app.vue ✓" || echo "  - app/app.vue ✗"
test -f nuxt.config.ts && echo "  - nuxt.config.ts ✓" || echo "  - nuxt.config.ts ✗"
echo ""

# Verificar componentes
echo "✓ Verificando componentes..."
for component in components/*.vue; do
    if grep -q "script setup" "$component" 2>/dev/null; then
        echo "  - $(basename $component) ✓"
    else
        echo "  - $(basename $component) (sem script setup)"
    fi
done
echo ""

# Verificar dependências principais
echo "✓ Verificando dependências..."
grep -q "nuxt" package.json && echo "  - nuxt ✓" || echo "  - nuxt ✗"
grep -q "@nuxt/ui" package.json && echo "  - @nuxt/ui ✓" || echo "  - @nuxt/ui ✗"
grep -q "vue" package.json && echo "  - vue ✓" || echo "  - vue ✗"
echo ""

echo "=== Diagnóstico Completo ==="
echo "Se todos os itens têm ✓, você pode iniciar o servidor:"
echo ""
echo "  npm run dev"
echo ""
