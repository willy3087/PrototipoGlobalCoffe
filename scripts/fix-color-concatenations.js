#!/usr/bin/env node

import fs from 'fs';

const file = 'src/components/common/StatusTag.tsx';

console.log('🎨 Corrigindo concatenações de cores...\n');

let content = fs.readFileSync(file, 'utf8');

// Substituir todas as concatenações por cores válidas do Chakra UI
const replacements = [
  // Background colors (cores claras)
  ['bg: \'teal.600\' + \'20\'', 'bg: \'teal.50\''],
  ['bg: \'orange.600\' + \'20\'', 'bg: \'orange.50\''],
  ['bg: \'green.600\' + \'20\'', 'bg: \'green.50\''],
  ['bg: \'orange.600\' + \'15\'', 'bg: \'orange.50\''],
  ['bg: \'brown.600\' + \'20\'', 'bg: \'brown.50\''],
  ['bg: \'gray.600\' + \'15\'', 'bg: \'gray.50\''],
  
  // Colors (cores principais)
  ['color: \'teal.600\'', 'color: \'teal.600\''],
  ['color: \'orange.600\'', 'color: \'orange.600\''],
  ['color: \'green.600\'', 'color: \'green.600\''],
  ['color: \'brown.600\'', 'color: \'brown.600\''],
  ['color: \'gray.600\'', 'color: \'gray.600\''],
  
  // Border colors (cores médias)
  ['borderColor: \'teal.600\' + \'40\'', 'borderColor: \'teal.200\''],
  ['borderColor: \'orange.600\' + \'40\'', 'borderColor: \'orange.200\''],
  ['borderColor: \'green.600\' + \'40\'', 'borderColor: \'green.200\''],
  ['borderColor: \'orange.600\' + \'30\'', 'borderColor: \'orange.200\''],
  ['borderColor: \'brown.600\' + \'40\'', 'borderColor: \'brown.200\''],
  ['borderColor: \'gray.600\' + \'30\'', 'borderColor: \'gray.200\'']
];

replacements.forEach(([from, to]) => {
  content = content.replace(new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), to);
});

fs.writeFileSync(file, content);

console.log('✅ Concatenações de cores corrigidas!');

// Verificar se ainda há concatenações
const stillHasConcatenations = content.match(/'\s*\+\s*'/g);
if (stillHasConcatenations) {
  console.log('⚠️  Ainda há concatenações no arquivo');
} else {
  console.log('✨ Todas as concatenações foram removidas!');
}