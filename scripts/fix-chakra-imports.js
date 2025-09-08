#!/usr/bin/env node

import fs from 'fs';
import { globSync } from 'glob';

const filesToFix = [
  'src/pages/Features.tsx',
  'src/pages/KPIsProdutor.tsx',
  'src/pages/DocumentViewer.tsx',
  'src/pages/CoffeeAnalysis.tsx',
  'src/pages/ProducerData.tsx'
];

filesToFix.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`🔧 Corrigindo: ${file}`);
    
    let content = fs.readFileSync(file, 'utf8');
    
    // Remover AlertIcon da importação do Chakra UI
    content = content.replace(/,\s*AlertIcon/g, '');
    content = content.replace(/AlertIcon,\s*/g, '');
    
    // Adicionar import do WarningTwoIcon se não existir
    if (content.includes('AlertIcon') && !content.includes('WarningTwoIcon')) {
      content = content.replace(
        "} from '@chakra-ui/react';",
        "} from '@chakra-ui/react';\nimport { WarningTwoIcon } from '@chakra-ui/icons';"
      );
    }
    
    // Substituir AlertIcon por WarningTwoIcon
    content = content.replace(/AlertIcon/g, 'WarningTwoIcon');
    
    fs.writeFileSync(file, content);
    console.log(`   ✅ Corrigido!`);
  }
});

console.log('\n✨ Correções concluídas!');