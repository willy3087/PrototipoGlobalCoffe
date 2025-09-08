#!/usr/bin/env node

import fs from 'fs';
import { globSync } from 'glob';

console.log('🔧 Corrigindo sintaxe das stories...\n');

const storyFiles = globSync('src/**/*.stories.tsx');

let fixedCount = 0;

storyFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  const originalContent = content;
  
  // Corrigir vírgulas extras em objetos
  content = content.replace(/,\s*,/g, ',');
  
  // Corrigir vírgulas no final seguidas de fechamento de bloco
  content = content.replace(/,\s*\n\s*}/g, '\n}');
  
  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    console.log(`   ✅ Corrigido: ${file}`);
    fixedCount++;
  }
});

console.log(`\n✨ Correções concluídas! ${fixedCount} arquivos corrigidos.`);