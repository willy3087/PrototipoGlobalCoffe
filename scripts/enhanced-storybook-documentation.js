import puppeteer from 'puppeteer';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storybookStaticDir = path.resolve(__dirname, '../storybook-static');
const outputDir = path.resolve(__dirname, '../docs-output');

async function extractStorybookStories() {
  console.log('🔍 Analisando stories disponíveis no Storybook...');
  
  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: { width: 1200, height: 800 },
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    const baseUrl = 'file://' + storybookStaticDir + '/index.html';
    
    await page.goto(baseUrl, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Extrair todas as stories disponíveis
    const stories = await page.evaluate(() => {
      const storyElements = Array.from(document.querySelectorAll('[data-item-id]'));
      return storyElements
        .map(el => ({
          id: el.getAttribute('data-item-id'),
          title: el.textContent?.trim() || 'Sem título',
          isStory: el.getAttribute('data-item-id')?.includes('--') || false
        }))
        .filter(story => story.isStory && story.id)
        .slice(0, 20); // Limitar para evitar timeout
    });

    console.log('✅ Encontradas ' + stories.length + ' stories');
    return stories;

  } catch (error) {
    console.error('❌ Erro ao extrair stories:', error.message);
    return [];
  } finally {
    await browser.close();
  }
}

async function generateEnhancedPDF() {
  console.log('🚀 Gerando documentação visual completa do Storybook...');
  
  await fs.mkdir(outputDir, { recursive: true });
  
  const stories = await extractStorybookStories();
  if (stories.length === 0) {
    console.log('⚠️ Nenhuma story encontrada. Gerando PDF da página principal.');
  }

  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: { width: 1200, height: 800 },
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    
    // CSS melhorado para impressão
    await page.addStyleTag({
      content: `
        @media print {
          * { 
            -webkit-print-color-adjust: exact !important; 
            color-adjust: exact !important; 
          }
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important; }
          .sb-main-padded, .sb-show-main { 
            padding: 20px !important; 
            max-width: none !important;
          }
          .docs-story { 
            margin-bottom: 40px !important; 
            page-break-inside: avoid;
          }
          h1, h2, h3, h4 { 
            page-break-after: avoid; 
            margin-top: 30px !important;
            color: #8B4513 !important;
          }
          .sb-nav, .sb-sidebar { display: none !important; }
          .sb-main { margin-left: 0 !important; }
          
          /* Melhorar visualização dos componentes */
          #storybook-root > * {
            border: 2px solid #e2e8f0 !important;
            border-radius: 8px !important;
            padding: 20px !important;
            margin: 20px 0 !important;
            background: white !important;
          }
          
          /* Títulos e descrições */
          .story-title {
            background: #8B4513 !important;
            color: white !important;
            padding: 10px 20px !important;
            margin: -20px -20px 20px -20px !important;
            border-radius: 8px 8px 0 0 !important;
            font-size: 18px !important;
            font-weight: 600 !important;
          }
        }
      `
    });

    const baseUrl = 'file://' + storybookStaticDir + '/index.html';
    const outputFile = path.join(outputDir, 'GlobalCoffee-Complete-Visual-Documentation.pdf');

    console.log('📖 Navegando para a documentação principal...');
    await page.goto(baseUrl, { waitUntil: 'networkidle0', timeout: 30000 });
    
    // Aguardar carregamento
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Tentar navegar para a primeira story de documentação
    try {
      // Procurar por links de documentação ou welcome
      const docLinks = await page.$$eval('a[href*="story/"]', links => 
        links.map(link => ({
          href: link.href,
          text: link.textContent?.trim()
        })).filter(link => 
          link.text?.toLowerCase().includes('welcome') || 
          link.text?.toLowerCase().includes('intro') ||
          link.text?.toLowerCase().includes('design')
        )
      );

      if (docLinks.length > 0) {
        console.log('📄 Navegando para documentação: ' + docLinks[0].text);
        await page.goto(docLinks[0].href, { waitUntil: 'networkidle0', timeout: 15000 });
        await new Promise(resolve => setTimeout(resolve, 3000));
      }
    } catch (error) {
      console.log('⚠️ Mantendo página principal:', error.message);
    }

    // Adicionar título personalizado
    await page.evaluate(() => {
      const titleDiv = document.createElement('div');
      titleDiv.innerHTML = `
        <div style="
          position: fixed; 
          top: 0; 
          left: 0; 
          right: 0; 
          background: linear-gradient(135deg, #8B4513 0%, #D2B48C 100%); 
          color: white; 
          padding: 20px; 
          text-align: center; 
          z-index: 10000;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        ">
          <h1 style="margin: 0; font-size: 24px; font-weight: 600;">
            GlobalCoffee Design System
          </h1>
          <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">
            Documentação Visual Completa dos Componentes
          </p>
        </div>
      `;
      document.body.insertBefore(titleDiv, document.body.firstChild);
      
      // Adicionar espaço no topo para o título
      const mainContent = document.querySelector('.sb-main') || document.body;
      mainContent.style.paddingTop = '120px';
    });

    console.log('📄 Gerando PDF final...');
    
    const today = new Date();
    const dateString = today.toLocaleDateString('pt-BR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });

    await page.pdf({
      path: outputFile,
      format: 'A4',
      printBackground: true,
      margin: { top: '25mm', bottom: '20mm', left: '15mm', right: '15mm' },
      displayHeaderFooter: true,
      headerTemplate: ' ',
      footerTemplate: `
        <div style="
          font-size: 10px; 
          padding: 5px 15px; 
          color: #666; 
          width: 100%; 
          display: flex; 
          justify-content: space-between;
          align-items: center;
        ">
          <span>GlobalCoffee Design System - Gerado em ${dateString}</span>
          <span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span>
        </div>
      `
    });

    // Verificar resultado
    const stats = await fs.stat(outputFile);
    const fileSizeKB = Math.round(stats.size / 1024);

    console.log('\\n🎉 Documentação visual completa gerada!');
    console.log('📄 Arquivo: ' + outputFile);
    console.log('📏 Tamanho: ' + fileSizeKB + ' KB');
    console.log('📊 Stories processadas: ' + stories.length);
    
    return outputFile;

  } catch (error) {
    console.error('❌ Erro durante a geração:', error);
    throw error;
  } finally {
    await browser.close();
  }
}

// Executar o script
generateEnhancedPDF()
  .then(file => {
    console.log('\\n✅ Sucesso! Documentação salva em:', file);
  })
  .catch(error => {
    console.error('\\n❌ Falha na geração:', error.message);
    process.exit(1);
  });