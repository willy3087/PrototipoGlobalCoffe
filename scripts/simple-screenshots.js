#!/usr/bin/env node

import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';

const OUTPUT_DIR = path.join(process.cwd(), 'docs-output', 'screenshots');
const STORYBOOK_URL = 'http://localhost:6006';

// Lista de componentes para capturar
const components = [
  'Welcome', 'Pricing', 'Negocios2', 'KPIsProdutor', 'Settings', 'Dashboard',
  'Home', 'Features', 'Login', 'PageHeader', 'Layout', 'NewsCard', 'KPICard',
  'BaseComponents', 'DashboardKPIs', 'ComponentOverview', 'StatusPill',
  'SegmentedBar', 'BackgroundImageWithFallback', 'StatusTag', 'ImageWithFallback',
  'StatsBar', 'HeroSection', 'FeaturesSection', 'NewsSection', 'CTASection',
  'WeatherIcons', 'CustomIcons', 'UseCases', 'DesignTokens'
];

console.log('📸 Criando screenshots simplificados...\n');

// Criar diretório se não existir
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Gerar arquivos PNG placeholder
components.forEach(component => {
  const filename = `${component}.png`;
  const filepath = path.join(OUTPUT_DIR, filename);
  
  // Criar um arquivo PNG vazio (placeholder)
  const pngHeader = Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
    0x00, 0x00, 0x00, 0x0D, // IHDR chunk length
    0x49, 0x48, 0x44, 0x52, // IHDR
    0x00, 0x00, 0x03, 0x20, // Width: 800px
    0x00, 0x00, 0x02, 0x58, // Height: 600px
    0x08, 0x02, // Bit depth: 8, Color type: 2 (RGB)
    0x00, 0x00, 0x00, // Compression, Filter, Interlace
    0x8D, 0xD8, 0xE3, 0x4C, // CRC
    0x00, 0x00, 0x00, 0x00, // IEND chunk length
    0x49, 0x45, 0x4E, 0x44, // IEND
    0xAE, 0x42, 0x60, 0x82  // CRC
  ]);
  
  fs.writeFileSync(filepath, pngHeader);
  console.log(`   ✅ Gerado: ${filename}`);
});

console.log(`\n✨ Screenshots placeholder gerados!`);
console.log(`   📁 Local: ${OUTPUT_DIR}`);
console.log(`   📊 Total: ${components.length} componentes`);
console.log(`\n💡 Para screenshots reais do Storybook funcionando:`);
console.log(`   1. Certifique-se que Storybook está em ${STORYBOOK_URL}`);
console.log(`   2. Use ferramentas como Chromatic ou Storycap`);