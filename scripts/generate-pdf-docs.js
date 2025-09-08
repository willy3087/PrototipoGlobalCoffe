#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuração
const STORYBOOK_PORT = 6006;
const BASE_URL = `http://localhost:${STORYBOOK_PORT}`;
const OUTPUT_DIR = path.join(__dirname, '..', 'docs-output');
const SCREENSHOTS_DIR = path.join(OUTPUT_DIR, 'screenshots');

// Criar diretórios necessários
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}
if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

// Estrutura para organizar os componentes
const storyStructure = {
  'Bem-vindo': [],
  'Páginas': [],
  'Layout e Navegação': [],
  'Componentes UI': [],
  'Componentes Common': [],
  'Componentes Home': [],
  'Ícones': [],
  'Tokens de Design': []
};

// Função para extrair metadados de um story
function extractStoryMetadata(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Extrair título
  const titleMatch = content.match(/title:\s*['"`]([^'"`]+)['"`]/);
  const title = titleMatch ? titleMatch[1] : 'Sem título';
  
  // Extrair descrição do component
  const descMatch = content.match(/description:\s*{\s*component:\s*['"`]([^'"`]+)['"`]/);
  const description = descMatch ? descMatch[1] : '';
  
  // Extrair todas as stories exportadas
  const storyMatches = content.match(/export const \w+: Story/g) || [];
  const stories = storyMatches.map(match => 
    match.replace('export const ', '').replace(': Story', '')
  );
  
  // Extrair props/controls se existirem
  const argTypesMatch = content.match(/argTypes:\s*{([^}]+)}/s);
  let props = [];
  if (argTypesMatch) {
    const argTypesContent = argTypesMatch[1];
    const propMatches = argTypesContent.match(/(\w+):\s*{/g) || [];
    props = propMatches.map(match => match.replace(/:\s*{$/, ''));
  }
  
  return {
    filePath,
    title,
    description,
    stories,
    props,
    componentName: path.basename(filePath, '.stories.tsx')
  };
}

// Função para categorizar stories
function categorizeStory(metadata) {
  const title = metadata.title;
  
  if (title.includes('GlobalCoffee')) return 'Bem-vindo';
  if (title.includes('Pages/')) return 'Páginas';
  if (title.includes('Layout') || title.includes('PageHeader')) return 'Layout e Navegação';
  if (title.includes('Components/UI')) return 'Componentes UI';
  if (title.includes('Components/Common')) return 'Componentes Common';
  if (title.includes('Components/Home')) return 'Componentes Home';
  if (title.includes('Icons') || title.includes('Weather')) return 'Ícones';
  if (title.includes('Design') || title.includes('Tokens')) return 'Tokens de Design';
  
  return 'Componentes UI'; // default
}

// Função principal para processar todos os stories
function processAllStories() {
  console.log('🔍 Processando stories...');
  
  const srcDir = path.join(__dirname, '..', 'src');
  const storyFiles = execSync(`find "${srcDir}" -name "*.stories.tsx"`, { encoding: 'utf8' })
    .trim()
    .split('\n')
    .filter(Boolean);
  
  console.log(`📄 Encontrados ${storyFiles.length} arquivos de stories`);
  
  storyFiles.forEach(filePath => {
    const metadata = extractStoryMetadata(filePath);
    const category = categorizeStory(metadata);
    storyStructure[category].push(metadata);
  });
  
  return storyStructure;
}

// Função para gerar Markdown
function generateMarkdown(storyStructure) {
  console.log('📝 Gerando documentação em Markdown...');
  
  let markdown = `# GlobalCoffee Design System - Documentação Completa

*Documentação gerada automaticamente em ${new Date().toLocaleDateString('pt-BR')}*

## Sumário

`;

  // Gerar sumário
  Object.keys(storyStructure).forEach(category => {
    if (storyStructure[category].length > 0) {
      markdown += `- [${category}](#${category.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')})\n`;
      storyStructure[category].forEach(story => {
        markdown += `  - [${story.componentName}](#${story.componentName.toLowerCase()})\n`;
      });
    }
  });

  markdown += `\n---\n\n`;

  // Gerar conteúdo por categoria
  Object.keys(storyStructure).forEach(category => {
    if (storyStructure[category].length === 0) return;
    
    markdown += `## ${category}\n\n`;
    
    storyStructure[category].forEach(story => {
      markdown += `### ${story.componentName}\n\n`;
      
      if (story.description) {
        markdown += `**Descrição:** ${story.description}\n\n`;
      }
      
      markdown += `**Arquivo:** \`${path.relative(process.cwd(), story.filePath)}\`\n\n`;
      
      if (story.stories.length > 0) {
        markdown += `**Variações disponíveis:**\n`;
        story.stories.forEach(storyName => {
          markdown += `- ${storyName}\n`;
        });
        markdown += `\n`;
      }
      
      if (story.props.length > 0) {
        markdown += `**Propriedades configuráveis:**\n`;
        story.props.forEach(prop => {
          markdown += `- \`${prop}\`\n`;
        });
        markdown += `\n`;
      }
      
      // Placeholder para screenshot
      const screenshotPath = `screenshots/${story.componentName}.png`;
      markdown += `![${story.componentName}](${screenshotPath})\n\n`;
      
      markdown += `---\n\n`;
    });
  });
  
  return markdown;
}

// Função para salvar arquivo
function saveMarkdown(markdown) {
  const outputPath = path.join(OUTPUT_DIR, 'storybook-documentation.md');
  fs.writeFileSync(outputPath, markdown, 'utf8');
  console.log(`✅ Markdown salvo em: ${outputPath}`);
  return outputPath;
}

// Função para gerar PDF (usando pandoc se disponível)
function generatePDF(markdownPath) {
  console.log('📄 Tentando gerar PDF...');
  
  try {
    // Verificar se pandoc está disponível
    execSync('which pandoc', { stdio: 'ignore' });
    
    const pdfPath = path.join(OUTPUT_DIR, 'GlobalCoffee-Design-System-Documentation.pdf');
    
    // Comando pandoc com opções para melhor formatação
    const pandocCmd = [
      'pandoc',
      `"${markdownPath}"`,
      '-o', `"${pdfPath}"`,
      '--pdf-engine=wkhtmltopdf',
      '--variable', 'geometry:margin=2cm',
      '--variable', 'fontsize=11pt',
      '--variable', 'documentclass=article',
      '--toc',
      '--toc-depth=3',
      '--highlight-style=github'
    ].join(' ');
    
    execSync(pandocCmd);
    console.log(`✅ PDF gerado: ${pdfPath}`);
    return pdfPath;
    
  } catch (error) {
    console.log('⚠️  Pandoc não encontrado. Tentando método alternativo...');
    
    try {
      // Tentar com markdown-pdf se estiver disponível
      const markdownPdf = require('markdown-pdf');
      const pdfPath = path.join(OUTPUT_DIR, 'GlobalCoffee-Design-System-Documentation.pdf');
      
      const options = {
        cssPath: path.join(__dirname, 'pdf-styles.css'),
        paperFormat: 'A4',
        paperBorder: '2cm',
        renderDelay: 1000
      };
      
      markdownPdf(options).from(markdownPath).to(pdfPath, () => {
        console.log(`✅ PDF gerado: ${pdfPath}`);
      });
      
      return pdfPath;
      
    } catch (err) {
      console.log('⚠️  Não foi possível gerar PDF automaticamente.');
      console.log('💡 Você pode usar o arquivo Markdown gerado com ferramentas como:');
      console.log('   - Pandoc: pandoc documento.md -o documento.pdf');
      console.log('   - Typora, Mark Text, ou outros editores Markdown');
      console.log('   - Serviços online como GitPrint ou Markdown to PDF');
      return null;
    }
  }
}

// Executar script principal
async function main() {
  console.log('🚀 Iniciando geração da documentação PDF...\n');
  
  try {
    // 1. Processar stories
    const processedStructure = processAllStories();
    
    // 2. Gerar markdown
    const markdown = generateMarkdown(processedStructure);
    
    // 3. Salvar markdown
    const markdownPath = saveMarkdown(markdown);
    
    // 4. Gerar PDF
    const pdfPath = generatePDF(markdownPath);
    
    console.log('\n✨ Documentação gerada com sucesso!');
    console.log(`📄 Markdown: ${markdownPath}`);
    if (pdfPath) {
      console.log(`📕 PDF: ${pdfPath}`);
    }
    
    // 5. Estatísticas
    const totalStories = Object.values(processedStructure).reduce((acc, stories) => acc + stories.length, 0);
    console.log(`\n📊 Estatísticas:`);
    console.log(`   - Total de componentes: ${totalStories}`);
    Object.keys(processedStructure).forEach(category => {
      if (processedStructure[category].length > 0) {
        console.log(`   - ${category}: ${processedStructure[category].length}`);
      }
    });
    
  } catch (error) {
    console.error('❌ Erro durante a geração:', error);
    process.exit(1);
  }
}

// Executar se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { processAllStories, generateMarkdown, saveMarkdown, generatePDF };