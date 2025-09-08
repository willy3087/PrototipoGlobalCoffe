# Guia Completo: MCP Word-Document-Server
**Tutorial Prático para Agentes eLai**

## 📋 Índice
1. [Visão Geral](#visão-geral)
2. [Configuração Inicial](#configuração-inicial)
3. [Operações Básicas](#operações-básicas)
4. [Formatação Avançada](#formatação-avançada)
5. [Fluxo de Trabalho Recomendado](#fluxo-de-trabalho-recomendado)
6. [Problemas Comuns e Soluções](#problemas-comuns-e-soluções)
7. [Exemplos Práticos](#exemplos-práticos)
8. [Boas Práticas](#boas-práticas)

## 🎯 Visão Geral

O **MCP Word-Document-Server** é uma ferramenta poderosa que permite manipular documentos Word (.docx) de forma programática. Este guia documenta as melhores práticas baseadas em experiência real de formatação de documentos técnicos.

### Capacidades Principais:
- ✅ Criação e manipulação de documentos DOCX
- ✅ Formatação de texto com fontes customizadas
- ✅ Aplicação de estilos e cores
- ✅ Inserção de conteúdo estruturado
- ✅ Gerenciamento de parágrafos e títulos
- ✅ Cópia e backup de documentos

## ⚙️ Configuração Inicial

### Sintaxe Base MCP
```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>nome_da_ferramenta</tool_name>
<arguments>
{
  "parameter": "value"
}
</arguments>
</use_mcp_tool>
```

## 🔧 Operações Básicas

### 1. Criação de Documento
```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>create_document</tool_name>
<arguments>
{
  "filename": "caminho/para/documento.docx",
  "title": "Título do Documento",
  "author": "Nome do Autor"
}
</arguments>
</use_mcp_tool>
```

### 2. Obter Informações do Documento
```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>get_document_outline</tool_name>
<arguments>
{
  "filename": "caminho/para/documento.docx"
}
</arguments>
</use_mcp_tool>
```

### 3. Inserir Conteúdo Básico
```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>add_paragraph</tool_name>
<arguments>
{
  "filename": "documento.docx",
  "text": "Texto do parágrafo",
  "style": "Normal"
}
</arguments>
</use_mcp_tool>
```

## 🎨 Formatação Avançada

### 1. Criação de Estilos Customizados

**⚠️ IMPORTANTE**: Sempre crie estilos customizados antes de aplicar formatação!

```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>create_custom_style</tool_name>
<arguments>
{
  "filename": "documento.docx",
  "style_name": "Estilo Personalizado",
  "font_name": "Arial",
  "font_size": 12,
  "color": "000000",
  "bold": true,
  "italic": false
}
</arguments>
</use_mcp_tool>
```

### 2. Formatação de Texto Específico

**⚠️ CRÍTICO**: Sempre obtenha o tamanho exato do parágrafo antes de formatar!

```xml
<!-- Primeiro: Obter informações do parágrafo -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>get_paragraph_text_from_document</tool_name>
<arguments>
{
  "filename": "documento.docx",
  "paragraph_index": 0
}
</arguments>
</use_mcp_tool>

<!-- Segundo: Aplicar formatação com tamanho correto -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>format_text</tool_name>
<arguments>
{
  "filename": "documento.docx",
  "paragraph_index": 0,
  "start_pos": 0,
  "end_pos": 44,
  "font_name": "Eurostyle BQ",
  "color": "000000",
  "bold": true
}
</arguments>
</use_mcp_tool>
```

### 3. Busca e Substituição
```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>search_and_replace</tool_name>
<arguments>
{
  "filename": "documento.docx",
  "find_text": "texto_antigo",
  "replace_text": "texto_novo"
}
</arguments>
</use_mcp_tool>
```

## 🔄 Fluxo de Trabalho Recomendado

### Cenário: Converter Markdown para DOCX Formatado

```mermaid
flowchart TD
    A[1. Criar Documento] --> B[2. Inserir Conteúdo Base]
    B --> C[3. Criar Estilos Customizados]
    C --> D[4. Obter Estrutura do Documento]
    D --> E[5. Aplicar Formatação por Parágrafo]
    E --> F[6. Verificar e Ajustar]
    F --> G[7. Criar Backup Final]
```

### Implementação Prática:

#### Passo 1: Criação e Setup
```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>create_document</tool_name>
<arguments>
{
  "filename": "apps/projeto/documento_final.docx",
  "title": "Documento Técnico",
  "author": "eLai Agent"
}
</arguments>
</use_mcp_tool>
```

#### Passo 2: Inserir Conteúdo
```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>add_paragraph</tool_name>
<arguments>
{
  "filename": "documento_final.docx",
  "text": "TÍTULO PRINCIPAL",
  "style": "Heading 1"
}
</arguments>
</use_mcp_tool>
```

#### Passo 3: Criar Estilos
```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>create_custom_style</tool_name>
<arguments>
{
  "filename": "documento_final.docx",
  "style_name": "Titulo Customizado",
  "font_name": "Eurostyle BQ",
  "color": "000000",
  "bold": true,
  "base_style": "Heading 1"
}
</arguments>
</use_mcp_tool>
```

#### Passo 4: Mapear Estrutura
```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>get_document_outline</tool_name>
<arguments>
{
  "filename": "documento_final.docx"
}
</arguments>
</use_mcp_tool>
```

#### Passo 5: Formatação Iterativa
```xml
<!-- Para cada parágrafo: -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>get_paragraph_text_from_document</tool_name>
<arguments>
{
  "filename": "documento_final.docx",
  "paragraph_index": N
}
</arguments>
</use_mcp_tool>

<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>format_text</tool_name>
<arguments>
{
  "filename": "documento_final.docx",
  "paragraph_index": N,
  "start_pos": 0,
  "end_pos": TAMANHO_REAL,
  "font_name": "Fonte Desejada",
  "color": "000000"
}
</arguments>
</use_mcp_tool>
```

## ⚠️ Problemas Comuns e Soluções

### 1. **Erro: "Invalid text positions"**
**Causa**: Usando `end_pos` maior que o tamanho real do parágrafo.

**Solução**:
```xml
<!-- SEMPRE fazer isso primeiro -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>get_paragraph_text_from_document</tool_name>
<arguments>
{
  "filename": "documento.docx",
  "paragraph_index": 0
}
</arguments>
</use_mcp_tool>
<!-- Use o tamanho real retornado -->
```

### 2. **Formatação Não Aplicada**
**Causa**: Estilo customizado não criado antes da aplicação.

**Solução**:
```xml
<!-- SEMPRE criar estilos primeiro -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>create_custom_style</tool_name>
<arguments>
{
  "filename": "documento.docx",
  "style_name": "Meu Estilo",
  "font_name": "Arial"
}
</arguments>
</use_mcp_tool>
```

### 3. **Perda de Backup**
**Solução**:
```xml
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>copy_document</tool_name>
<arguments>
{
  "source_filename": "documento.docx",
  "destination_filename": "documento_backup.docx"
}
</arguments>
</use_mcp_tool>
```

## 📝 Exemplos Práticos

### Exemplo 1: Documento Técnico Completo

```xml
<!-- 1. Criar documento -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>create_document</tool_name>
<arguments>
{
  "filename": "relatorio_tecnico.docx",
  "title": "Relatório Técnico - Sistema XYZ",
  "author": "Equipe eLai"
}
</arguments>
</use_mcp_tool>

<!-- 2. Criar estilos -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>create_custom_style</tool_name>
<arguments>
{
  "filename": "relatorio_tecnico.docx",
  "style_name": "Titulo Principal",
  "font_name": "Eurostyle BQ",
  "font_size": 16,
  "color": "000000",
  "bold": true
}
</arguments>
</use_mcp_tool>

<!-- 3. Adicionar conteúdo -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>add_heading</tool_name>
<arguments>
{
  "filename": "relatorio_tecnico.docx",
  "text": "INTRODUÇÃO",
  "level": 1
}
</arguments>
</use_mcp_tool>

<!-- 4. Formatar título -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>format_text</tool_name>
<arguments>
{
  "filename": "relatorio_tecnico.docx",
  "paragraph_index": 0,
  "start_pos": 0,
  "end_pos": 10,
  "font_name": "Eurostyle BQ",
  "color": "000000",
  "bold": true
}
</arguments>
</use_mcp_tool>
```

### Exemplo 2: Formatação de Múltiplos Estilos

```xml
<!-- Estilo para títulos -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>create_custom_style</tool_name>
<arguments>
{
  "filename": "documento.docx",
  "style_name": "Titulo Eurostyle",
  "font_name": "Eurostyle BQ",
  "color": "000000",
  "bold": true
}
</arguments>
</use_mcp_tool>

<!-- Estilo para corpo de texto -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>create_custom_style</tool_name>
<arguments>
{
  "filename": "documento.docx",
  "style_name": "Corpo Caecilia",
  "font_name": "Caecilia LT Std",
  "color": "000000",
  "base_style": "Normal"
}
</arguments>
</use_mcp_tool>
```

## 💡 Boas Práticas

### ✅ **SEMPRE FAZER:**

1. **Verificar Tamanho do Parágrafo**:
   ```xml
   <use_mcp_tool>
   <tool_name>get_paragraph_text_from_document</tool_name>
   ```

2. **Criar Estilos Primeiro**:
   ```xml
   <use_mcp_tool>
   <tool_name>create_custom_style</tool_name>
   ```

3. **Fazer Backup**:
   ```xml
   <use_mcp_tool>
   <tool_name>copy_document</tool_name>
   ```

4. **Mapear Estrutura**:
   ```xml
   <use_mcp_tool>
   <tool_name>get_document_outline</tool_name>
   ```

### ❌ **NUNCA FAZER:**

1. **Aplicar formatação sem verificar tamanho**
2. **Usar `end_pos` arbitrário**
3. **Formatar sem criar estilos customizados**
4. **Trabalhar sem backup**

### 🔄 **Fluxo de Trabalho Eficiente:**

```
📄 Criar → 🎨 Estilos → 📝 Conteúdo → 📋 Mapear → ✏️ Formatar → 💾 Backup
```

## 📊 Tabela de Referência Rápida

| Operação | Ferramenta | Parâmetros Críticos |
|----------|------------|---------------------|
| Criar Doc | `create_document` | `filename`, `title` |
| Adicionar Texto | `add_paragraph` | `filename`, `text`, `style` |
| Criar Estilo | `create_custom_style` | `style_name`, `font_name`, `color` |
| Formatar Texto | `format_text` | `paragraph_index`, `start_pos`, `end_pos` |
| Obter Info | `get_paragraph_text_from_document` | `paragraph_index` |
| Backup | `copy_document` | `source_filename`, `destination_filename` |

## 🔍 Debugging e Troubleshooting

### Comandos Úteis para Debug:

```xml
<!-- Ver estrutura completa -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>get_document_outline</tool_name>
<arguments>{"filename": "documento.docx"}</arguments>
</use_mcp_tool>

<!-- Ver texto específico -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>get_paragraph_text_from_document</tool_name>
<arguments>{"filename": "documento.docx", "paragraph_index": 0}</arguments>
</use_mcp_tool>

<!-- Ver todo o conteúdo -->
<use_mcp_tool>
<server_name>word-document-server</server_name>
<tool_name>get_document_text</tool_name>
<arguments>{"filename": "documento.docx"}</arguments>
</use_mcp_tool>
```

## 🎯 Conclusão

Este guia documenta o fluxo de trabalho completo para usar o MCP Word-Document-Server de forma eficiente. A chave do sucesso está em seguir a sequência correta de operações e sempre verificar os dados antes de aplicar formatação.

**Lembrete Final**: Sempre teste com documentos pequenos antes de aplicar em documentos grandes, e mantenha backups regulares durante o processo de formatação.

---

**Versão**: 1.0  
**Última Atualização**: Setembro 2025  
**Autor**: eLai Tool Expert Mode