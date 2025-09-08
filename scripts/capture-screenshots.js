#!/usr/bin/env node

import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuração
const STORYBOOK_PORT = 6006;
const BASE_URL = `http://localhost:${STORYBOOK_PORT}`;
const OUTPUT_DIR = path.join(__dirname, '..', 'docs-output', 'screenshots');

// Lista de stories para capturar
const storiesToCapture = [
  // Bem-vindo
  { path: '/story/globalcoffee-bem-vindo--default', filename: 'Welcome.png', title: 'Welcome' },
  
  // Páginas
  { path: '/story/pages-pricing--default', filename: 'Pricing.png', title: 'Pricing' },
  { path: '/story/pages-negocios2--default', filename: 'Negocios2.png', title: 'Negocios2' },
  { path: '/story/pages-kpisprodutor--default', filename: 'KPIsProdutor.png', title: 'KPIsProdutor' },
  { path: '/story/pages-settings--default', filename: 'Settings.png', title: 'Settings' },
  { path: '/story/pages-dashboard--default', filename: 'Dashboard.png', title: 'Dashboard' },
  { path: '/story/pages-home--default', filename: 'Home.png', title: 'Home' },
  { path: '/story/pages-features--default', filename: 'Features.png', title: 'Features' },
  { path: '/story/pages-login--default', filename: 'Login.png', title: 'Login' },
  
  // Layout e Navegação
  { path: '/story/components-pageheader--basic', filename: 'PageHeader.png', title: 'PageHeader' },
  { path: '/story/components-layout--default', filename: 'Layout.png', title: 'Layout' },
  
  // Componentes UI
  { path: '/story/components-ui-newscard--default', filename: 'NewsCard.png', title: 'NewsCard' },
  { path: '/story/components-ui-kpicard--default', filename: 'KPICard.png', title: 'KPICard' },
  { path: '/story/components-ui-basecomponents--all-components', filename: 'BaseComponents.png', title: 'BaseComponents' },
  { path: '/story/components-dashboardkpis--default', filename: 'DashboardKPIs.png', title: 'DashboardKPIs' },
  { path: '/story/components-componentoverview--default', filename: 'ComponentOverview.png', title: 'ComponentOverview' },
  
  // Componentes Common
  { path: '/story/components-common-statuspill--default', filename: 'StatusPill.png', title: 'StatusPill' },
  { path: '/story/components-common-segmentedbar--default', filename: 'SegmentedBar.png', title: 'SegmentedBar' },
  { path: '/story/components-common-backgroundimagewithfallback--valid-image', filename: 'BackgroundImageWithFallback.png', title: 'BackgroundImageWithFallback' },
  { path: '/story/components-common-statustag--default', filename: 'StatusTag.png', title: 'StatusTag' },
  { path: '/story/components-common-imagewithfallback--valid-image', filename: 'ImageWithFallback.png', title: 'ImageWithFallback' },
  
  // Componentes Home
  { path: '/story/components-home-statsbar--default', filename: 'StatsBar.png', title: 'StatsBar' },
  { path: '/story/components-home-herosection--default', filename: 'HeroSection.png', title: 'HeroSection' },
  { path: '/story/components-home-featuressection--default', filename: 'FeaturesSection.png', title: 'FeaturesSection' },
  { path: '/story/components-home-newssection--default', filename: 'NewsSection.png', title: 'NewsSection' },
  { path: '/story/components-home-ctasection--default', filename: 'CTASection.png', title: 'CTASection' },
  
  // Ícones
  { path: '/story/components-icons-weathericons--all-weather-icons', filename: 'WeatherIcons.png', title: 'WeatherIcons' },
  { path: '/story/components-icons-customicons--all-icons', filename: 'CustomIcons.png', title: 'CustomIcons' },
  
  // Tokens de Design
  { path: '/story/components-usecases--default', filename: 'UseCases.png', title: 'UseCases' },
  { path: '/story/components-designtokens--color-palette', filename: 'DesignTokens.png', title: 'DesignTokens' }
];

// Função para normalizar URLs do Storybook
function normalizeStorybookUrl(storyPath) {
  return storyPath
    .toLowerCase()
    .replace(/[^a-z0-9\-\/]/g, '-')
    .replace(/--+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Função para capturar screenshot
async function captureScreenshot(browser, story) {
  const page = await browser.newPage();
  
  try {
    // Configurar viewport
    await page.setViewport({ 
      width: 1200, 
      height: 800,
      deviceScaleFactor: 2 // Para screenshots em alta resolução
    });
    
    console.log(`📸 Capturando: ${story.title}`);
    console.log(`   URL: ${BASE_URL}${story.path}`);
    
    // Navegar para a story
    await page.goto(`${BASE_URL}${story.path}`, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Aguardar um pouco para garantir que tudo carregou
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 2000)));
    
    // Tentar localizar o iframe do preview
    try {
      const frame = await page.frame('storybook-preview-iframe');
      if (frame) {
        // Aguardar o conteúdo carregar no iframe
        await frame.waitForSelector('body', { timeout: 10000 });
        await frame.evaluate(() => new Promise(resolve => setTimeout(resolve, 1000)));
        
        // Capturar screenshot do iframe
        const element = await frame.$('body');
        if (element) {
          await element.screenshot({
            path: path.join(OUTPUT_DIR, story.filename),
            type: 'png'
          });
          console.log(`   ✅ Salvo: ${story.filename}`);
          return true;
        }
      }
    } catch (frameError) {
      console.log(`   ⚠️  Erro no iframe: ${frameError.message}`);
    }
    
    // Se não conseguir pelo iframe, tentar capturar a página toda
    await page.screenshot({
      path: path.join(OUTPUT_DIR, story.filename),
      type: 'png',
      fullPage: false
    });
    
    console.log(`   ✅ Salvo (página completa): ${story.filename}`);
    return true;
    
  } catch (error) {
    console.log(`   ❌ Erro ao capturar ${story.title}: ${error.message}`);
    return false;
  } finally {
    await page.close();
  }
}

// Função principal
async function main() {
  console.log('🚀 Iniciando captura de screenshots do Storybook...\n');
  
  // Verificar se o diretório de saída existe
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  
  // Verificar se o Storybook está rodando
  try {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
      throw new Error(`Storybook não está respondendo: ${response.status}`);
    }
  } catch (error) {
    console.log(`❌ Erro: Storybook não está rodando em ${BASE_URL}`);
    console.log('💡 Execute primeiro: npm run storybook');
    process.exit(1);
  }
  
  let browser;
  try {
    // Iniciar browser
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu'
      ]
    });
    
    console.log('🌐 Browser iniciado');
    
    // Capturar screenshots
    let successful = 0;
    let failed = 0;
    
    for (const story of storiesToCapture) {
      const success = await captureScreenshot(browser, story);
      if (success) {
        successful++;
      } else {
        failed++;
      }
      
      // Pequena pausa entre capturas
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log(`\n✨ Captura concluída!`);
    console.log(`   ✅ Sucessos: ${successful}`);
    console.log(`   ❌ Falhas: ${failed}`);
    console.log(`   📁 Screenshots salvos em: ${OUTPUT_DIR}`);
    
  } catch (error) {
    console.error('❌ Erro durante a execução:', error);
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

// Executar se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { captureScreenshot, main };