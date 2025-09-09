#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

/**
 * Script para converter todos os arquivos DOCX para PDF na pasta public/doc/
 * 
 * Requisitos:
 * 1. LibreOffice instalado no sistema (para conversão)
 * 2. Node.js para executar o script
 * 
 * Como usar:
 * node scripts/convert-docx-to-pdf.js
 */

// Diretório base onde estão os documentos
const DOC_DIR = path.join(__dirname, '..', 'public', 'doc');

// Função para encontrar todos os arquivos DOCX recursivamente
function findDocxFiles(dir) {
  const docxFiles = [];
  
  function searchDir(currentDir) {
    const items = fs.readdirSync(currentDir, { withFileTypes: true });
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item.name);
      
      if (item.isDirectory()) {
        searchDir(fullPath);
      } else if (item.isFile() && item.name.toLowerCase().endsWith('.docx')) {
        // Pular arquivos temporários do Word (começam com ~$)
        if (!item.name.startsWith('~$')) {
          docxFiles.push(fullPath);
        }
      }
    }
  }
  
  searchDir(dir);
  return docxFiles;
}

// Função para verificar se LibreOffice está instalado
function checkLibreOffice() {
  try {
    execSync('soffice --version', { stdio: 'ignore' });
    return true;
  } catch (error) {
    return false;
  }
}

// Função para converter DOCX para PDF usando LibreOffice
function convertToPdf(docxPath) {
  try {
    const dir = path.dirname(docxPath);
    const fileName = path.basename(docxPath, '.docx');
    const pdfPath = path.join(dir, `${fileName}.pdf`);
    
    // Se o PDF já existe e é mais novo que o DOCX, pular
    if (fs.existsSync(pdfPath)) {
      const docxStat = fs.statSync(docxPath);
      const pdfStat = fs.statSync(pdfPath);
      
      if (pdfStat.mtime > docxStat.mtime) {
        console.log(`✓ PDF já existe e está atualizado: ${path.relative(DOC_DIR, pdfPath)}`);
        return true;
      }
    }
    
    console.log(`🔄 Convertendo: ${path.relative(DOC_DIR, docxPath)}`);
    
    // Comando LibreOffice para converter DOCX para PDF
    const command = `soffice --headless --convert-to pdf --outdir "${dir}" "${docxPath}"`;
    
    execSync(command, { stdio: 'ignore' });
    
    if (fs.existsSync(pdfPath)) {
      console.log(`✅ Convertido: ${path.relative(DOC_DIR, pdfPath)}`);
      return true;
    } else {
      console.log(`❌ Falha na conversão: ${path.relative(DOC_DIR, docxPath)}`);
      return false;
    }
    
  } catch (error) {
    console.error(`❌ Erro ao converter ${path.relative(DOC_DIR, docxPath)}:`, error.message);
    return false;
  }
}

// Função principal
function main() {
  console.log('🚀 Iniciando conversão DOCX → PDF\n');
  
  // Verificar se o diretório existe
  if (!fs.existsSync(DOC_DIR)) {
    console.error(`❌ Diretório não encontrado: ${DOC_DIR}`);
    process.exit(1);
  }
  
  // Verificar se LibreOffice está instalado
  if (!checkLibreOffice()) {
    console.error('❌ LibreOffice não está instalado!');
    console.log('\n💡 Para instalar o LibreOffice:');
    console.log('   macOS: brew install --cask libreoffice');
    console.log('   Ubuntu/Debian: sudo apt-get install libreoffice');
    console.log('   Windows: Baixe em https://www.libreoffice.org/');
    process.exit(1);
  }
  
  console.log('✅ LibreOffice encontrado');
  
  // Encontrar todos os arquivos DOCX
  const docxFiles = findDocxFiles(DOC_DIR);
  
  if (docxFiles.length === 0) {
    console.log('ℹ️  Nenhum arquivo DOCX encontrado');
    return;
  }
  
  console.log(`📄 Encontrados ${docxFiles.length} arquivos DOCX\n`);
  
  // Contadores
  let converted = 0;
  let skipped = 0;
  let failed = 0;
  
  // Converter cada arquivo
  for (const docxFile of docxFiles) {
    const result = convertToPdf(docxFile);
    
    if (result === true) {
      if (fs.existsSync(path.join(path.dirname(docxFile), `${path.basename(docxFile, '.docx')}.pdf`))) {
        converted++;
      } else {
        skipped++;
      }
    } else {
      failed++;
    }
  }
  
  // Resumo final
  console.log('\n📊 Resumo da conversão:');
  console.log(`   ✅ Convertidos: ${converted}`);
  console.log(`   ℹ️  Já atualizados: ${skipped}`);
  console.log(`   ❌ Falharam: ${failed}`);
  console.log(`   📄 Total processados: ${docxFiles.length}`);
  
  if (failed > 0) {
    console.log('\n⚠️  Alguns arquivos falharam na conversão. Verifique os logs acima.');
  } else {
    console.log('\n🎉 Conversão concluída com sucesso!');
  }
}

// Executar script
if (require.main === module) {
  main();
}

module.exports = { findDocxFiles, convertToPdf };