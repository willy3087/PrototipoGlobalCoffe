#!/bin/bash

echo "📸 Capturando screenshots do Storybook..."

# URL base do Storybook
STORYBOOK_URL="http://localhost:6006"
OUTPUT_DIR="docs-output/screenshots"

# Criar diretório se não existir
mkdir -p "$OUTPUT_DIR"

# Lista de stories para capturar
stories=(
  "?path=/story/globalcoffee-bem-vindo--default Welcome.png"
  "?path=/story/pages-pricing--default Pricing.png"
  "?path=/story/pages-negocios2--default Negocios2.png"
  "?path=/story/pages-kpisprodutor--default KPIsProdutor.png"
  "?path=/story/pages-settings--default Settings.png"
  "?path=/story/pages-dashboard--default Dashboard.png"
  "?path=/story/pages-home--default Home.png"
  "?path=/story/pages-features--default Features.png"
  "?path=/story/pages-login--default Login.png"
  "?path=/story/components-pageheader--basic PageHeader.png"
  "?path=/story/components-layout--default Layout.png"
  "?path=/story/components-ui-newscard--default NewsCard.png"
  "?path=/story/components-ui-kpicard--default KPICard.png"
  "?path=/story/components-ui-basecomponents--button-default BaseComponents.png"
  "?path=/story/components-dashboardkpis--default DashboardKPIs.png"
  "?path=/story/components-componentoverview--all-components ComponentOverview.png"
  "?path=/story/components-common-statuspill--default StatusPill.png"
  "?path=/story/components-common-segmentedbar--default SegmentedBar.png"
  "?path=/story/components-common-backgroundimagewithfallback--valid-image BackgroundImageWithFallback.png"
  "?path=/story/components-common-statustag--default StatusTag.png"
  "?path=/story/components-common-imagewithfallback--valid-image ImageWithFallback.png"
  "?path=/story/components-home-statsbar--default StatsBar.png"
  "?path=/story/components-home-herosection--default HeroSection.png"
  "?path=/story/components-home-featuressection--default FeaturesSection.png"
  "?path=/story/components-home-newssection--default NewsSection.png"
  "?path=/story/components-home-ctasection--default CTASection.png"
  "?path=/story/components-icons-weathericons--all-weather-icons WeatherIcons.png"
  "?path=/story/components-icons-customicons--all-icons CustomIcons.png"
  "?path=/story/components-usecases--default UseCases.png"
  "?path=/story/components-designtokens--color-system DesignTokens.png"
)

echo "🚀 Usando Node.js Puppeteer simples..."

# Criar arquivo Node.js simples para screenshot
cat > temp_screenshot.js << 'EOF'
const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  
  // Definir viewport
  await page.setViewport({ width: 1200, height: 800 });
  
  const url = process.argv[2];
  const filename = process.argv[3];
  
  console.log(`📸 Capturando: ${filename}`);
  
  try {
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
    await page.waitForTimeout(3000);
    
    // Capturar screenshot
    await page.screenshot({ 
      path: filename,
      type: 'png',
      fullPage: false
    });
    
    console.log(`   ✅ Salvo: ${filename}`);
  } catch (error) {
    console.log(`   ❌ Erro: ${error.message}`);
  }
  
  await browser.close();
})();
EOF

# Instalar puppeteer se necessário
if ! command -v node &> /dev/null || ! npm list puppeteer &> /dev/null; then
    echo "📦 Instalando Puppeteer..."
    npm install puppeteer --no-save
fi

# Capturar cada story
for story in "${stories[@]}"; do
    path=$(echo $story | cut -d' ' -f1)
    filename=$(echo $story | cut -d' ' -f2)
    
    full_url="${STORYBOOK_URL}${path}"
    output_file="${OUTPUT_DIR}/${filename}"
    
    node temp_screenshot.js "$full_url" "$output_file"
    sleep 1
done

# Limpar arquivo temporário
rm temp_screenshot.js

echo "✨ Screenshots capturados!"
echo "📁 Local: $OUTPUT_DIR"