#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Função para extrair informações mais detalhadas dos stories
function extractDetailedInfo(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Extrair informações básicas
  const titleMatch = content.match(/title:\s*['"`]([^'"`]+)['"`]/);
  const title = titleMatch ? titleMatch[1] : 'Sem título';
  
  const descMatch = content.match(/description:\s*{\s*component:\s*['"`]([^'"`]+)['"`]/);
  const description = descMatch ? descMatch[1] : '';
  
  // Extrair stories com seus nomes amigáveis
  const storyExports = [];
  const storyMatches = content.match(/export const (\w+): Story = {[^}]*name:\s*['"`]([^'"`]+)['"`]/g);
  if (storyMatches) {
    storyMatches.forEach(match => {
      const nameMatch = match.match(/export const (\w+): Story = {[^}]*name:\s*['"`]([^'"`]+)['"`]/);
      if (nameMatch) {
        storyExports.push({
          export: nameMatch[1],
          name: nameMatch[2]
        });
      }
    });
  }
  
  // Se não encontrou stories com nome, pegar as exportações básicas
  if (storyExports.length === 0) {
    const basicExports = content.match(/export const \w+: Story/g) || [];
    basicExports.forEach(match => {
      const exportName = match.replace('export const ', '').replace(': Story', '');
      storyExports.push({
        export: exportName,
        name: exportName
      });
    });
  }
  
  // Extrair props/argTypes com descrições
  const props = [];
  const argTypesMatch = content.match(/argTypes:\s*{([^}]+)}/s);
  if (argTypesMatch) {
    const argTypesContent = argTypesMatch[1];
    const propRegex = /(\w+):\s*{[^}]*description:\s*['"`]([^'"`]+)['"`]/g;
    let propMatch;
    while ((propMatch = propRegex.exec(argTypesContent)) !== null) {
      props.push({
        name: propMatch[1],
        description: propMatch[2]
      });
    }
    
    // Se não encontrou descrições, pegar só os nomes das props
    if (props.length === 0) {
      const propNames = argTypesContent.match(/(\w+):\s*{/g) || [];
      propNames.forEach(match => {
        const propName = match.replace(/:\s*{$/, '');
        props.push({
          name: propName,
          description: 'Propriedade configurável'
        });
      });
    }
  }
  
  // Extrair decorators/contextos utilizados
  const contexts = [];
  if (content.includes('ChakraProvider')) contexts.push('Chakra UI');
  if (content.includes('BrowserRouter')) contexts.push('React Router');
  if (content.includes('ThemeProvider')) contexts.push('Theme Context');
  
  // Extrair parâmetros específicos
  const viewports = [];
  const viewportMatches = content.match(/defaultViewport:\s*['"`]([^'"`]+)['"`]/g);
  if (viewportMatches) {
    viewportMatches.forEach(match => {
      const viewport = match.match(/['"`]([^'"`]+)['"`]/)[1];
      viewports.push(viewport);
    });
  }
  
  return {
    filePath,
    title,
    description,
    stories: storyExports,
    props,
    contexts,
    viewports,
    componentName: path.basename(filePath, '.stories.tsx'),
    category: categorizeStory(title)
  };
}

function categorizeStory(title) {
  if (title.includes('GlobalCoffee')) return 'Introdução';
  if (title.includes('Pages/')) return 'Páginas';
  if (title.includes('Layout') || title.includes('PageHeader')) return 'Layout e Navegação';
  if (title.includes('Components/UI')) return 'Componentes UI';
  if (title.includes('Components/Common')) return 'Componentes Common';
  if (title.includes('Components/Home')) return 'Componentes Home';
  if (title.includes('Icons') || title.includes('Weather')) return 'Ícones';
  if (title.includes('Design') || title.includes('Tokens')) return 'Tokens de Design';
  return 'Componentes UI';
}

// Função para gerar Markdown aprimorado
function generateEnhancedMarkdown() {
  console.log('📝 Gerando documentação aprimorada...');
  
  const srcDir = path.join(__dirname, '..', 'src');
  const storyFiles = fs.readdirSync(srcDir, { recursive: true })
    .filter(file => file.endsWith('.stories.tsx'))
    .map(file => path.join(srcDir, file));
  
  console.log(`📄 Processando ${storyFiles.length} arquivos de stories`);
  
  // Processar todos os stories
  const storyStructure = {};
  storyFiles.forEach(filePath => {
    const metadata = extractDetailedInfo(filePath);
    if (!storyStructure[metadata.category]) {
      storyStructure[metadata.category] = [];
    }
    storyStructure[metadata.category].push(metadata);
  });
  
  // Ordenar categorias
  const orderedCategories = [
    'Introdução',
    'Tokens de Design', 
    'Componentes UI',
    'Componentes Common',
    'Componentes Home',
    'Ícones',
    'Layout e Navegação',
    'Páginas'
  ];
  
  let markdown = `# 📚 GlobalCoffee Design System
## Documentação Completa dos Componentes

<div style="text-align: center; color: #666; font-style: italic; margin: 20px 0;">
Documentação gerada automaticamente em ${new Date().toLocaleDateString('pt-BR', { 
  weekday: 'long',
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})}
</div>

---

## 🎯 Sobre este Documento

Este documento contém a documentação completa de todos os componentes do **GlobalCoffee Design System**, uma plataforma desenvolvida especificamente para produtores de café brasileiros. 

### 📊 Estatísticas do Projeto

- **Total de Componentes**: ${Object.values(storyStructure).reduce((acc, stories) => acc + stories.length, 0)}
- **Categorias**: ${Object.keys(storyStructure).length}
- **Framework**: React 18 + TypeScript
- **UI Library**: Chakra UI
- **Build Tool**: Vite

### 🎨 Princípios de Design

1. **Simplicidade Rural**: Interface clara e intuitiva para uso no campo
2. **Responsividade**: Otimizado para dispositivos móveis e desktop  
3. **Acessibilidade**: Compatível com leitores de tela e navegação por teclado
4. **Identidade Visual**: Paleta inspirada no universo do café

---

## 📑 Índice

`;

  // Gerar índice
  orderedCategories.forEach(category => {
    if (storyStructure[category] && storyStructure[category].length > 0) {
      markdown += `### ${getCategoryIcon(category)} ${category}\n`;
      storyStructure[category]
        .sort((a, b) => a.componentName.localeCompare(b.componentName))
        .forEach(story => {
          markdown += `- [${story.componentName}](#${story.componentName.toLowerCase()})\n`;
        });
      markdown += '\n';
    }
  });

  markdown += `---

## 📖 Componentes Detalhados

`;

  // Gerar conteúdo por categoria
  orderedCategories.forEach(category => {
    if (!storyStructure[category] || storyStructure[category].length === 0) return;
    
    markdown += `## ${getCategoryIcon(category)} ${category}

${getCategoryDescription(category)}

`;
    
    storyStructure[category]
      .sort((a, b) => a.componentName.localeCompare(b.componentName))
      .forEach(story => {
        markdown += generateComponentSection(story);
      });
  });

  // Adicionar apêndices
  markdown += `
---

## 📋 Apêndices

### A. Guia de Instalação

\`\`\`bash
# Clone o repositório
git clone [repository-url]

# Instale as dependências
npm install

# Execute o Storybook
npm run storybook

# Execute a aplicação
npm run dev
\`\`\`

### B. Estrutura do Projeto

\`\`\`
src/
├── components/
│   ├── ui/           # Componentes de interface
│   ├── common/       # Componentes reutilizáveis
│   ├── home/         # Componentes da home
│   └── icons/        # Ícones customizados
├── pages/            # Páginas da aplicação
├── styles/           # Estilos e temas
├── contexts/         # Contextos React
└── stories/          # Stories do Storybook
\`\`\`

### C. Tecnologias Utilizadas

| Tecnologia | Versão | Propósito |
|------------|--------|-----------|
| React | 18.x | Framework principal |
| TypeScript | 5.x | Tipagem estática |
| Chakra UI | 2.x | Sistema de componentes |
| Storybook | 9.x | Documentação |
| Vite | 5.x | Build tool |
| React Router | 7.x | Roteamento |

---

<div style="text-align: center; color: #8B4513; font-weight: bold; margin-top: 40px;">
☕ Desenvolvido para a comunidade cafeeira brasileira
</div>
`;

  return markdown;
}

function getCategoryIcon(category) {
  const icons = {
    'Introdução': '🏠',
    'Tokens de Design': '🎨',
    'Componentes UI': '🧩',
    'Componentes Common': '🔧',
    'Componentes Home': '🏡',
    'Ícones': '🎯',
    'Layout e Navegação': '🧭',
    'Páginas': '📄'
  };
  return icons[category] || '📦';
}

function getCategoryDescription(category) {
  const descriptions = {
    'Introdução': 'Componentes de apresentação e boas-vindas do sistema.',
    'Tokens de Design': 'Elementos fundamentais do design system como cores, tipografia e espaçamentos.',
    'Componentes UI': 'Componentes de interface reutilizáveis como cards, botões e formulários.',
    'Componentes Common': 'Utilitários e componentes auxiliares usados em toda a aplicação.',
    'Componentes Home': 'Componentes específicos da página inicial da plataforma.',
    'Ícones': 'Biblioteca de ícones customizados para clima e funcionalidades específicas.',
    'Layout e Navegação': 'Componentes estruturais para layout e navegação da aplicação.',
    'Páginas': 'Páginas completas da aplicação com funcionalidades específicas.'
  };
  return descriptions[category] || 'Componentes diversos da aplicação.';
}

function generateComponentSection(story) {
  let section = `### ${story.componentName}

> **${story.description || 'Componente do sistema GlobalCoffee'}**

`;

  // Informações técnicas
  section += `**📁 Localização**: \`${path.relative(process.cwd(), story.filePath)}\`

`;

  // Contextos utilizados
  if (story.contexts.length > 0) {
    section += `**🔌 Dependências**: ${story.contexts.join(', ')}

`;
  }

  // Variações disponíveis
  if (story.stories.length > 0) {
    section += `**🎭 Variações Disponíveis**:
`;
    story.stories.forEach(storyItem => {
      section += `- **${storyItem.name}**: ${storyItem.export}\n`;
    });
    section += '\n';
  }

  // Propriedades configuráveis
  if (story.props.length > 0) {
    section += `**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
`;
    story.props.forEach(prop => {
      section += `| \`${prop.name}\` | ${prop.description} |\n`;
    });
    section += '\n';
  }

  // Viewports suportados
  if (story.viewports.length > 0) {
    section += `**📱 Viewports Testados**: ${story.viewports.join(', ')}

`;
  }

  // Exemplo de uso (placeholder)
  section += `**💡 Exemplo de Uso**:

\`\`\`tsx
import ${story.componentName} from './${path.dirname(path.relative(path.join(process.cwd(), 'src'), story.filePath))}/${story.componentName}';

// Implementação básica
<${story.componentName} ${story.props.length > 0 ? story.props.map(p => `${p.name}={...}`).join(' ') : ''} />
\`\`\`

---

`;

  return section;
}

// Função principal
async function main() {
  console.log('🚀 Gerando documentação aprimorada...\n');
  
  try {
    const enhancedMarkdown = generateEnhancedMarkdown();
    
    const outputDir = path.join(__dirname, '..', 'docs-output');
    const outputPath = path.join(outputDir, 'GlobalCoffee-Design-System-Enhanced.md');
    
    fs.writeFileSync(outputPath, enhancedMarkdown, 'utf8');
    console.log(`✅ Markdown aprimorado salvo em: ${outputPath}`);
    
    return outputPath;
    
  } catch (error) {
    console.error('❌ Erro durante a geração:', error);
    process.exit(1);
  }
}

// Executar se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { generateEnhancedMarkdown, main };