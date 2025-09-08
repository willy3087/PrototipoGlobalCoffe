import puppeteer from 'puppeteer';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storybookStaticDir = path.resolve(__dirname, '../storybook-static');
const outputFile = path.resolve(__dirname, '../docs-output/GlobalCoffee-Storybook-Visual-Documentation.pdf');

async function createStorybookPDF() {
  console.log('🚀 Iniciando conversão do Storybook para PDF...');
  
  // Verificar se o diretório estático existe
  try {
    await fs.access(storybookStaticDir);
  } catch (error) {
    console.error('❌ Diretório storybook-static não encontrado. Execute "pnpm build-storybook" primeiro.');
    process.exit(1);
  }
  
  // Criar diretório de saída
  const outputDir = path.dirname(outputFile);
  await fs.mkdir(outputDir, { recursive: true });
  
  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: {
      width: 1200,
      height: 800
    },
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  console.log('🌐 Navegador iniciado');
  
  try {
    const page = await browser.newPage();
    
    // Configurar CSS para impressão
    await page.addStyleTag({
      content: `
        @media print {
          * { 
            -webkit-print-color-adjust: exact !important; 
            color-adjust: exact !important; 
          }
          .sb-show-main { padding: 20px !important; }
          .sb-main-padded { padding: 20px !important; }
          .docs-story > div { margin-bottom: 40px !important; }
          .sbdocs { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
          h1, h2, h3, h4 { page-break-after: avoid; }
          .story-container { page-break-inside: avoid; margin-bottom: 30px; }
        }
      `
    });
    
    const baseUrl = 'file://' + storybookStaticDir + '/index.html';
    console.log('📂 Carregando Storybook de: ' + baseUrl);
    
    // Testar acesso ao Storybook
    await page.goto(baseUrl, { waitUntil: 'networkidle0', timeout: 30000 });
    console.log('✅ Storybook carregado com sucesso');
    
    // Aguardar a interface carregar completamente
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Aguardar elementos específicos do Storybook
    try {
      await page.waitForSelector('#storybook-explorer-menu', { timeout: 10000 });
      console.log('✅ Menu do Storybook carregado');
    } catch (error) {
      console.log('⚠️ Menu não encontrado, continuando...');
    }
    
    const today = new Date();
    const dateString = today.toLocaleDateString('pt-BR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    
    console.log('📄 Gerando PDF completo do Storybook...');
    
    // Gerar PDF de toda a página principal do Storybook
    const finalPdf = await page.pdf({
      path: outputFile,
      format: 'A4',
      printBackground: true,
      margin: { top: '20mm', bottom: '20mm', left: '20mm', right: '20mm' },
      displayHeaderFooter: true,
      headerTemplate: `
        <div style="font-size: 10px; padding: 5px 20px; color: #666; width: 100%; text-align: center;">
          GlobalCoffee Design System - Documentação Visual
        </div>
      `,
      footerTemplate: `
        <div style="font-size: 10px; padding: 5px 20px; color: #666; width: 100%; display: flex; justify-content: space-between;">
          <span>Gerado em ${dateString}</span>
          <span class="pageNumber"></span>
        </div>
      `
    });
    
    // Verificar tamanho do arquivo
    const stats = await fs.stat(outputFile);
    const fileSizeKB = Math.round(stats.size / 1024);
    
    console.log('\\n📊 Resultado da conversão:');
    console.log('✅ PDF do Storybook gerado com sucesso');
    console.log('📄 Arquivo salvo em: ' + outputFile);
    console.log('📏 Tamanho do arquivo: ' + fileSizeKB + ' KB');
    console.log('\\n🎉 Documentação visual pronta para uso!');
    
  } catch (error) {
    console.error('❌ Erro fatal durante a conversão:', error);
  } finally {
    await browser.close();
    console.log('🌐 Navegador fechado');
  }
}

// Executar a conversão
createStorybookPDF().catch(console.error);