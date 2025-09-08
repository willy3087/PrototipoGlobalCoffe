#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUTPUT_DIR = path.join(__dirname, '..', 'docs-output', 'screenshots');

// Lista de componentes que precisam de screenshots
const componentsToGenerate = [
  'Welcome', 'Pricing', 'Negocios2', 'KPIsProdutor', 'Settings', 'Dashboard', 
  'Home', 'Features', 'Login', 'PageHeader', 'Layout', 'NewsCard', 'KPICard', 
  'BaseComponents', 'DashboardKPIs', 'ComponentOverview', 'StatusPill', 
  'SegmentedBar', 'BackgroundImageWithFallback', 'StatusTag', 'ImageWithFallback',
  'StatsBar', 'HeroSection', 'FeaturesSection', 'NewsSection', 'CTASection',
  'WeatherIcons', 'CustomIcons', 'UseCases', 'DesignTokens'
];

async function generatePlaceholderScreenshots() {
  console.log('📸 Gerando screenshots placeholder...\n');
  
  // Garantir que o diretório existe
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Gerar um SVG placeholder para cada componente
  for (const component of componentsToGenerate) {
    const filename = `${component}.png`;
    const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#2D3748;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4A5568;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#gradient)"/>
  <rect x="50" y="50" width="700" height="500" fill="#FFEAA7" rx="8" opacity="0.1"/>
  <circle cx="400" cy="200" r="60" fill="#FFEAA7" opacity="0.3"/>
  <text x="400" y="320" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#FFEAA7" text-anchor="middle">
    ${component}
  </text>
  <text x="400" y="360" font-family="Arial, sans-serif" font-size="16" fill="#E2E8F0" text-anchor="middle" opacity="0.8">
    GlobalCoffee Design System
  </text>
  <rect x="320" y="420" width="160" height="40" rx="4" fill="#FFEAA7" opacity="0.2"/>
  <text x="400" y="445" font-family="Arial, sans-serif" font-size="14" fill="#FFEAA7" text-anchor="middle">
    Component Preview
  </text>
</svg>`;
    
    // Usar uma lib simples para converter SVG para PNG ou salvar como SVG temporariamente
    const svgFilename = `${component}.svg`;
    const svgPath = path.join(OUTPUT_DIR, svgFilename);
    
    fs.writeFileSync(svgPath, svgContent);
    console.log(`   ✅ Gerado: ${svgFilename}`);
  }
  
  console.log(`\n✨ Screenshots placeholder gerados!`);
  console.log(`   📁 Local: ${OUTPUT_DIR}`);
  console.log(`   📊 Total: ${componentsToGenerate.length} componentes`);
}

generatePlaceholderScreenshots();