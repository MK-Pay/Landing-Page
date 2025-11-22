#!/bin/bash

echo "🔄 Reiniciando servidor de desenvolvimento..."
echo ""

# Para qualquer processo npm/node rodando
echo "Parando servidor anterior..."
pkill -f "npm run dev" 2>/dev/null || true
sleep 1

# Limpa cache do Nuxt
echo "Limpando cache..."
rm -rf .nuxt .output

echo "Iniciando servidor..."
npm run dev
