# Análise de Dependências - GlobalCoffee React Dashboard

## Status: ✅ Todas as dependências estão instaladas localmente

### Comparação: package.json vs Instalado

#### Dependências de Produção
| Pacote | package.json | Instalado | Status |
|--------|-------------|-----------|--------|
| @chakra-ui/icons | ^2.2.4 | 2.2.4 | ✅ |
| @chakra-ui/react | ^2.8.0 | 2.10.9 | ✅ (versão mais recente) |
| @emotion/react | ^11.11.0 | 11.14.0 | ✅ (versão mais recente) |
| @emotion/styled | ^11.11.0 | 11.14.1 | ✅ (versão mais recente) |
| @mui/icons-material | ^6.5.0 | 6.5.0 | ✅ |
| @types/axios | ^0.9.36 | 0.9.36 | ✅ |
| @types/chart.js | ^2.9.41 | 2.9.41 | ✅ |
| @types/color | ^4.2.0 | 4.2.0 | ✅ |
| @types/react-chartjs-2 | ^2.0.2 | 2.5.7 | ✅ (versão mais recente) |
| @types/react-icons | ^2.2.7 | 2.2.7 | ✅ |
| @types/react-leaflet | ^2.8.3 | 2.8.3 | ✅ |
| axios | ^1.6.0 | 1.11.0 | ✅ (versão mais recente) |
| chart.js | ^4.4.0 | 4.5.0 | ✅ (versão mais recente) |
| claude | ^0.1.1 | 0.1.2 | ✅ (versão mais recente) |
| color | ^5.0.0 | 5.0.1 | ✅ (versão mais recente) |
| framer-motion | ^10.16.0 | 10.18.0 | ✅ (versão mais recente) |
| leaflet | ^1.9.4 | 1.9.4 | ✅ |
| mermaid | ^10.9.0 | 10.9.4 | ✅ (versão mais recente) |
| react | ^18.3.1 | 18.3.1 | ✅ |
| react-chartjs-2 | ^5.2.0 | 5.3.0 | ✅ (versão mais recente) |
| react-dom | ^18.3.1 | 18.3.1 | ✅ |
| react-feather | ^2.0.10 | 2.0.10 | ✅ |
| react-icons | ^5.5.0 | 5.5.0 | ✅ |
| react-leaflet | ^4.2.1 | 4.2.1 | ✅ |
| react-markdown | ^10.1.0 | 10.1.0 | ✅ |
| react-router-dom | ^7.8.0 | 7.8.2 | ✅ (versão mais recente) |

#### Dependências de Desenvolvimento
| Pacote | package.json | Instalado | Status |
|--------|-------------|-----------|--------|
| @storybook/addon-docs | ^9.1.4 | 9.1.5 | ✅ (versão mais recente) |
| @storybook/react-vite | ^9.1.4 | 9.1.5 | ✅ (versão mais recente) |
| @storybook/test-runner | ^0.23.0 | 0.23.0 | ✅ |
| @testing-library/react | ^14.1.0 | 14.3.1 | ✅ (versão mais recente) |
| @testing-library/user-event | ^14.5.0 | 14.6.1 | ✅ (versão mais recente) |
| @types/leaflet | ^1.9.20 | 1.9.20 | ✅ |
| @types/node | ^24.3.1 | 24.3.1 | ✅ |
| @types/react | ^18.3.23 | 18.3.24 | ✅ (versão mais recente) |
| @types/react-dom | ^18.3.7 | 18.3.7 | ✅ |
| @vitejs/plugin-react | ^4.2.0 | 4.7.0 | ✅ (versão mais recente) |
| @vitest/coverage-v8 | ^1.2.0 | 1.6.1 | ✅ (versão mais recente) |
| better-opn | ^3.0.2 | 3.0.2 | ✅ |
| glob | ^11.0.3 | 11.0.3 | ✅ |
| jsdom | ^23.2.0 | 23.2.0 | ✅ |
| puppeteer | ^24.19.0 | 24.19.0 | ✅ |
| storybook | ^9.1.4 | 9.1.5 | ✅ (versão mais recente) |
| storybook-addon-remix-react-router | ^5.0.0 | 5.0.0 | ✅ |
| storycap | ^5.0.1 | 5.0.1 | ✅ |
| storycap-testrun | ^1.0.0 | 1.0.0 | ✅ |
| typescript | ^5.3.0 | 5.9.2 | ✅ (versão mais recente) |
| vite | ^5.0.0 | 5.4.20 | ✅ (versão mais recente) |
| vitest | ^1.2.0 | 1.6.1 | ✅ (versão mais recente) |

### Principais Bibliotecas Utilizadas no Código

Baseado na análise dos imports encontrados nos arquivos do projeto:

#### UI/Design System
- **@chakra-ui/react** - Framework de UI principal
- **@chakra-ui/icons** - Ícones do Chakra UI
- **@emotion/react** & **@emotion/styled** - CSS-in-JS (dependência do Chakra)
- **framer-motion** - Animações

#### Ícones
- **react-icons** - Biblioteca principal de ícones
- **react-feather** - Ícones Feather
- **@mui/icons-material** - Ícones do Material Design

#### Visualização de Dados
- **chart.js** - Biblioteca de gráficos
- **react-chartjs-2** - Wrapper React para Chart.js
- **leaflet** & **react-leaflet** - Mapas interativos

#### Roteamento e Navegação
- **react-router-dom** - Roteamento SPA

#### Utilitários
- **axios** - Requisições HTTP
- **react-markdown** - Renderização de Markdown
- **mermaid** - Diagramas
- **color** - Manipulação de cores

#### Desenvolvimento
- **storybook** - Documentação de componentes
- **vitest** - Testes unitários
- **@testing-library/react** - Testes de componentes React
- **puppeteer** - Automação de browser

### Dependências Usadas mas Não Instaladas

⚠️ **Dependência Faltante Encontrada:**

| Pacote | Onde é usado | Linha | Status |
|--------|--------------|-------|--------|
| markdown-pdf | scripts/generate-pdf-docs.js | 218 | ❌ Não instalado |

Este pacote é usado como fallback no script de geração de PDF, mas não está listado no package.json nem instalado.

### Conclusão

⚠️ **Existe 1 dependência usada mas não instalada:** `markdown-pdf` é referenciada no arquivo [`scripts/generate-pdf-docs.js`](scripts/generate-pdf-docs.js:218) como método alternativo para gerar PDFs quando o pandoc não está disponível.

**Nota:** Esta dependência é usada apenas em um bloco try/catch como alternativa, então o projeto ainda funciona sem ela, mas o script de geração de PDF pode falhar se o pandoc também não estiver instalado no sistema.

### Observações

1. **Versões Atualizadas**: Muitos pacotes instalados estão em versões mais recentes do que as especificadas no package.json, o que é bom para segurança e recursos novos.

2. **Tipos TypeScript**: O projeto inclui todos os tipos necessários para TypeScript (@types/*).

3. **Dependências Desnecessárias?**: 
   - **claude** (0.1.2) - Verificar se está sendo usado
   - Alguns @types/* em dependencies poderiam estar em devDependencies

4. **Organização**: O projeto está bem organizado com separação clara entre dependências de produção e desenvolvimento.

### Recomendações

1. **Instalar dependência faltante** (se necessário):
   ```bash
   pnpm add -D markdown-pdf
   ```
   Ou remover a referência do código se não for mais necessária.

2. **Atualizar package.json**: Considere atualizar as versões no package.json para refletir as versões instaladas:
   ```bash
   pnpm update
   ```

3. **Mover @types/* para devDependencies**: Tipos TypeScript geralmente devem estar em devDependencies:
   ```bash
   pnpm remove @types/axios @types/chart.js @types/color @types/react-chartjs-2 @types/react-icons @types/react-leaflet
   pnpm add -D @types/axios @types/chart.js @types/color @types/react-chartjs-2 @types/react-icons @types/react-leaflet
   ```

4. **Verificar uso de 'claude'**: Verificar se o pacote 'claude' está sendo utilizado no projeto.