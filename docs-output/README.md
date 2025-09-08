# 📚 GlobalCoffee Design System - Documentação

Este diretório contém a documentação completa do Design System da GlobalCoffee gerada automaticamente a partir dos componentes Storybook.

## 📄 Arquivos Disponíveis

### Documentação em PDF
- **`GlobalCoffee-Design-System-Final.pdf`** ⭐ - **VERSÃO PRINCIPAL**
  - Documentação mais completa e detalhada
  - Inclui exemplos de código, propriedades e descrições técnicas
  - Formatação profissional para impressão ou distribuição
  - 95KB, ~30 componentes documentados

- **`GlobalCoffee-Design-System-Documentation.pdf`** - Versão inicial básica
  - Documentação simplificada
  - Lista todos os componentes com informações básicas
  - 161KB

### Documentação em Markdown
- **`GlobalCoffee-Design-System-Enhanced.md`** - Markdown completo com emojis
- **`GlobalCoffee-Design-System-Clean.md`** - Versão sem emojis (usada para gerar PDF)
- **`storybook-documentation.md`** - Versão inicial básica

### Screenshots (Placeholder)
- **`screenshots/`** - Diretório preparado para capturas de tela dos componentes
  - Para gerar screenshots automáticos, execute: `npm run capture-screenshots`

## 🚀 Como Usar

### Para Visualizar
1. Abra o arquivo PDF principal: `GlobalCoffee-Design-System-Final.pdf`
2. Ou visualize o markdown no seu editor preferido

### Para Regenerar a Documentação
```bash
# No diretório raiz do projeto
cd apps/react-dashboard

# Gerar documentação básica
node scripts/generate-pdf-docs.js

# Gerar documentação aprimorada
node scripts/enhance-documentation.js

# Gerar novo PDF
pandoc docs-output/GlobalCoffee-Design-System-Clean.md -o docs-output/GlobalCoffee-Design-System-Final.pdf --variable geometry:margin=2.5cm --variable fontsize=11pt --variable documentclass=article --toc --toc-depth=3 --variable colorlinks=true --variable linkcolor=blue --variable urlcolor=blue --pdf-engine=xelatex
```

### Para Capturar Screenshots (Opcional)
```bash
# Instalar dependência (se ainda não foi instalado)
npm install --save-dev puppeteer --legacy-peer-deps

# Executar Storybook em uma aba do terminal
npm run storybook

# Em outra aba, capturar screenshots
node scripts/capture-screenshots.js
```

## 📊 Estatísticas

- **Total de Componentes**: 30
- **Categorias**: 8
  - Introdução (1)
  - Páginas (8)
  - Layout e Navegação (2)
  - Componentes UI (5)
  - Componentes Common (5)
  - Componentes Home (5)
  - Ícones (2)
  - Tokens de Design (2)

## 🛠️ Estrutura Técnica

### Scripts de Geração
- `scripts/generate-pdf-docs.js` - Extração básica de metadados
- `scripts/enhance-documentation.js` - Geração avançada com análise detalhada
- `scripts/capture-screenshots.js` - Captura automatizada de screenshots (opcional)

### Tecnologias Utilizadas
- **Pandoc** - Conversão Markdown → PDF
- **Node.js** - Scripts de automação
- **Puppeteer** - Captura de screenshots (opcional)
- **XeLaTeX** - Engine de geração de PDF

## 📈 Próximos Passos

1. **Screenshots Automáticos**: Implementar captura completa de screenshots
2. **Integração CI/CD**: Automatizar geração da documentação no pipeline
3. **Versionamento**: Adicionar controle de versões na documentação
4. **Interatividade**: Links diretos para stories no Storybook
5. **Métricas**: Incluir estatísticas de uso e performance

## 🤝 Contribuindo

Para atualizar esta documentação:

1. Modifique os arquivos `.stories.tsx` dos componentes
2. Execute os scripts de geração
3. Revise o PDF gerado
4. Commit as alterações

---

*Documentação gerada automaticamente em ${new Date().toLocaleDateString('pt-BR')}*
*Sistema desenvolvido para a comunidade cafeeira brasileira*