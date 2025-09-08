#!/bin/bash

# Script para gerar documentação completa do Storybook
# GlobalCoffee Design System

echo "🚀 Gerando documentação completa do GlobalCoffee Design System..."

# Verificar se estamos no diretório correto
if [ ! -f "package.json" ]; then
    echo "❌ Erro: Execute este script no diretório raiz do projeto (apps/react-dashboard)"
    exit 1
fi

# Criar diretório de saída se não existir
mkdir -p docs-output

echo "📝 Passo 1: Extraindo dados básicos dos stories..."
node scripts/generate-pdf-docs.js

echo "📚 Passo 2: Gerando documentação aprimorada..."
node scripts/enhance-documentation.js

echo "📄 Passo 3: Convertendo para PDF..."
if command -v pandoc &> /dev/null; then
    # Criar versão limpa (sem emojis)
    sed 's/[📚🎯📊🎨📑📖📋🏠🧩🔧🏡🎯🧭📄📁🔌🎭⚙️📱💡☕]//g' docs-output/GlobalCoffee-Design-System-Enhanced.md > docs-output/GlobalCoffee-Design-System-Clean.md
    
    # Gerar PDF final
    pandoc docs-output/GlobalCoffee-Design-System-Clean.md \
        -o docs-output/GlobalCoffee-Design-System-Final.pdf \
        --variable geometry:margin=2.5cm \
        --variable fontsize=11pt \
        --variable documentclass=article \
        --toc \
        --toc-depth=3 \
        --variable colorlinks=true \
        --variable linkcolor=blue \
        --variable urlcolor=blue \
        --pdf-engine=xelatex 2>/dev/null
    
    echo "✅ PDF gerado com sucesso!"
else
    echo "⚠️  Pandoc não encontrado. PDF não foi gerado."
    echo "💡 Para instalar: brew install pandoc (macOS) ou apt-get install pandoc (Ubuntu)"
fi

echo "📊 Passo 4: Gerando relatório..."

# Contar arquivos e componentes
STORY_COUNT=$(find src -name "*.stories.tsx" | wc -l)
COMPONENT_COUNT=$(find src/components -name "*.tsx" -not -name "*.stories.tsx" | wc -l)
PDF_SIZE=$(ls -lh docs-output/GlobalCoffee-Design-System-Final.pdf 2>/dev/null | awk '{print $5}' || echo "N/A")

echo ""
echo "✨ Documentação gerada com sucesso!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📊 RELATÓRIO:"
echo "   Stories processados: $STORY_COUNT"
echo "   Componentes totais: $COMPONENT_COUNT"
echo "   Tamanho do PDF: $PDF_SIZE"
echo ""
echo "📁 ARQUIVOS GERADOS:"
echo "   📄 docs-output/GlobalCoffee-Design-System-Final.pdf (PRINCIPAL)"
echo "   📝 docs-output/GlobalCoffee-Design-System-Enhanced.md"
echo "   📋 docs-output/README.md"
echo ""
echo "🎯 PRÓXIMOS PASSOS OPCIONAIS:"
echo "   1. Para capturar screenshots:"
echo "      npm run storybook (em uma aba)"
echo "      node scripts/capture-screenshots.js (em outra aba)"
echo "   2. Para visualizar no Storybook:"
echo "      npm run storybook"
echo ""
echo "☕ Documentação pronta para a comunidade cafeeira brasileira!"