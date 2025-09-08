#!/usr/bin/env node

import fs from 'fs';
import { globSync } from 'glob';

console.log('🔧 Corrigindo referências ao ThemeContext...\n');

// Mapeamento de cores para equivalentes no Chakra UI
const colorMapping = {
  'currentTheme.colors.status.info': 'blue.600',
  'currentTheme.colors.status.info + \'20\'': 'blue.50',
  'currentTheme.colors.status.info + \'15\'': 'blue.50',
  'currentTheme.colors.status.info + \'30\'': 'blue.200',
  'currentTheme.colors.status.info + \'40\'': 'blue.200',
  
  'currentTheme.colors.status.success': 'green.600',
  'currentTheme.colors.status.success + \'20\'': 'green.50',
  'currentTheme.colors.status.success + \'40\'': 'green.200',
  
  'currentTheme.colors.status.warning': 'orange.600',
  'currentTheme.colors.status.warning + \'20\'': 'orange.50',
  'currentTheme.colors.status.warning + \'15\'': 'orange.50',
  'currentTheme.colors.status.warning + \'30\'': 'orange.200',
  'currentTheme.colors.status.warning + \'40\'': 'orange.200',
  
  'currentTheme.colors.primary': 'brown.600',
  'currentTheme.colors.primary + \'20\'': 'brown.50',
  'currentTheme.colors.primary + \'40\'': 'brown.200',
  
  'currentTheme.colors.secondary': 'teal.600',
  'currentTheme.colors.secondary + \'20\'': 'teal.50',
  'currentTheme.colors.secondary + \'40\'': 'teal.200',
  
  'currentTheme.colors.text.secondary': 'gray.600',
  'currentTheme.colors.text.secondary + \'15\'': 'gray.50',
  'currentTheme.colors.text.secondary + \'30\'': 'gray.200'
};

const filesToFix = [
  'src/components/common/StatusTag.tsx',
  'src/components/common/StatusPill.tsx'
];

let totalFixed = 0;

filesToFix.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`🔧 Corrigindo: ${file}`);
    
    let content = fs.readFileSync(file, 'utf8');
    let fileFixed = 0;
    
    // Substituir imports do ThemeContext por useTheme do Chakra
    if (content.includes('useThemeContext')) {
      content = content.replace(/import.*useThemeContext.*from.*ThemeContext.*;?\n?/g, '');
      content = content.replace(/import\s*\{([^}]+)\}\s*from\s*'@chakra-ui\/react';/, (match, imports) => {
        if (!imports.includes('useTheme')) {
          return `import { ${imports}, useTheme } from '@chakra-ui/react';`;
        }
        return match;
      });
      
      content = content.replace(/const\s*{\s*currentTheme\s*}\s*=\s*useThemeContext\(\);/, 'const theme = useTheme();');
      fileFixed++;
    }
    
    // Substituir todas as referências de cores
    Object.entries(colorMapping).forEach(([oldColor, newColor]) => {
      const regex = new RegExp(oldColor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      if (content.match(regex)) {
        content = content.replace(regex, `'${newColor}'`);
        fileFixed++;
      }
    });
    
    if (fileFixed > 0) {
      fs.writeFileSync(file, content);
      console.log(`   ✅ ${fileFixed} correções aplicadas`);
      totalFixed += fileFixed;
    } else {
      console.log(`   ⏭️  Nenhuma correção necessária`);
    }
  }
});

console.log(`\n✨ Correção concluída! Total: ${totalFixed} correções aplicadas.`);