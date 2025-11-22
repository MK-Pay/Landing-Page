#!/bin/bash

# Limpar cache e artefatos de build
echo "Limpando cache do Nuxt..."
rm -rf .nuxt
rm -rf .output
rm -rf node_modules/.vite
rm -rf node_modules/.cache

# Iniciar servidor de desenvolvimento
echo "Iniciando servidor..."
npm run dev
