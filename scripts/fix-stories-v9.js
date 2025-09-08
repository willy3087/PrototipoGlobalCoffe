#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { globSync } from 'glob';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, '..');

async function fixStoriesForV9() {
  console.log('🔧 Corrigindo stories para Storybook v9...\n');
  
  try {
    // Encontrar todos os arquivos .stories.tsx
    const storyFiles = globSync('src/**/*.stories.tsx', {
      cwd: projectRoot,
      absolute: true
    });

    console.log(`📁 Encontrados ${storyFiles.length} arquivos de stories`);

    let filesFixed = 0;
    
    for (const filePath of storyFiles) {
      let content = fs.readFileSync(filePath, 'utf8');
      let modified = false;
      
      // Remover configurações de viewport, controls e backgrounds
      if (content.includes('viewport:') || content.includes('controls:') || content.includes('backgrounds:')) {
        // Remover blocos parameters com viewport
        content = content.replace(/parameters:\s*\{[^{}]*viewport:\s*\{[^{}]*\}[^{}]*\}/gs, '');
        // Remover blocos parameters com controls  
        content = content.replace(/parameters:\s*\{[^{}]*controls:\s*\{[^{}]*\}[^{}]*\}/gs, '');
        // Remover blocos parameters com backgrounds
        content = content.replace(/parameters:\s*\{[^{}]*backgrounds:\s*\{[^{}]*\}[^{}]*\}/gs, '');
        modified = true;
      }
      
      if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`   ✅ Corrigido: ${path.relative(projectRoot, filePath)}`);
        filesFixed++;
      }
    }
    
    console.log(`\n✨ Correção concluída!`);
    console.log(`   📝 Arquivos corrigidos: ${filesFixed}/${storyFiles.length}`);
    
  } catch (error) {
    console.error('❌ Erro durante a correção:', error.message);
    process.exit(1);
  }
}

fixStoriesForV9();