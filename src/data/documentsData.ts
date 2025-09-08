export interface Document {
  name: string;
  path: string;
  category: string;
  description: string;
  fileType: string;
}

export const documents: Document[] = [
  // === 01. Pesquisas de Mercado - Análises Técnicas ===
  {
    name: "Documento Geral GlobalCoffe",
    path: "01_Pesquisas_Mercado/Analises_Tecnicas/Docuemnto Geral-GlobalCoffe.md",
    category: "01. Pesquisas de Mercado - Análises Técnicas",
    description: "Análise de mercado sobre café verde e fatores globais.",
    fileType: "md"
  },
  // ... (demais objetos já presentes até linha 138)
  {
    name: "Resumo Pesquisas GlobalCoffee (TXT)",
    path: "01_Pesquisas_Mercado/Relatorios_Finais/resumo_pesquisas_globalcoffee.txt",
    category: "01. Pesquisas de Mercado - Relatórios Finais",
    description: "Resumo das pesquisas em formato texto.",
    fileType: "txt"
  },

  // === 02. Personas e UX - Produtores ===
  {
    name: "Estruturas de Personas Updated",
    path: "02_Personas_UX/Produtores/Estruturas_de_Personas_updated.docx",
    category: "02. Personas e UX - Produtores",
    description: "Perfil de usuário: estrutura de personas atualizada.",
    fileType: "docx"
  },
  {
    name: "Personas Produtor de Café",
    path: "02_Personas_UX/Produtores/Personas Produtor de Café.docx",
    category: "02. Personas e UX - Produtores",
    description: "Perfil de usuário: persona de produtor de café.",
    fileType: "docx"
  },
  {
    name: "Função Persona 1",
    path: "02_Personas_UX/Produtores/funcao_persona1.md",
    category: "02. Personas e UX - Produtores",
    description: "Perfil de usuário: função persona 1.",
    fileType: "md"
  },
  {
    name: "Função Persona 2",
    path: "02_Personas_UX/Produtores/funcao_persona2.md",
    category: "02. Personas e UX - Produtores",
    description: "Perfil de usuário: função persona 2.",
    fileType: "md"
  },
  {
    name: "Função Persona 3",
    path: "02_Personas_UX/Produtores/funcao_persona3.md",
    category: "02. Personas e UX - Produtores",
    description: "Perfil de usuário: função persona 3.",
    fileType: "md"
  },
  {
    name: "Função Persona A",
    path: "02_Personas_UX/Produtores/funcao_personaA.md",
    category: "02. Personas e UX - Produtores",
    description: "Perfil de usuário: função persona A.",
    fileType: "md"
  },
  {
    name: "Função Persona B",
    path: "02_Personas_UX/Produtores/funcao_personaB.md",
    category: "02. Personas e UX - Produtores",
    description: "Perfil de usuário: função persona B.",
    fileType: "md"
  },
  {
    name: "Função Persona C",
    path: "02_Personas_UX/Produtores/funcao_personaC.md",
    category: "02. Personas e UX - Produtores",
    description: "Perfil de usuário: função persona C.",
    fileType: "md"
  },
  {
    name: "Jornada Ana Carolina",
    path: "02_Personas_UX/Produtores/Jornada_ana_carolina.mmd",
    category: "02. Personas e UX - Produtores",
    description: "Jornada do usuário: Ana Carolina.",
    fileType: "mmd"
  },
  {
    name: "Jornada do Produtor Rural",
    path: "02_Personas_UX/Produtores/Jornada_do_produtor_rural.mmd",
    category: "02. Personas e UX - Produtores",
    description: "Jornada do usuário: produtor rural.",
    fileType: "mmd"
  },
  {
    name: "Jornada Roberto Santos",
    path: "02_Personas_UX/Produtores/Jornada_roberto_santos.mmd",
    category: "02. Personas e UX - Produtores",
    description: "Jornada do usuário: Roberto Santos.",
    fileType: "mmd"
  },
  {
    name: "Service Blueprint Ana Carolina",
    path: "02_Personas_UX/Produtores/Service_Blueprint_Ana_Carolina_Plataforma_Global_Coffee.mmd",
    category: "02. Personas e UX - Produtores",
    description: "Blueprint de serviço: Ana Carolina.",
    fileType: "mmd"
  },
  {
    name: "Service Blueprint José Silva",
    path: "02_Personas_UX/Produtores/service_blueprint_jose_silva.mmd",
    category: "02. Personas e UX - Produtores",
    description: "Blueprint de serviço: José Silva.",
    fileType: "mmd"
  },
  {
    name: "Service Blueprint Roberto Santos",
    path: "02_Personas_UX/Produtores/service_blueprint_roberto_santos.mmd",
    category: "02. Personas e UX - Produtores",
    description: "Blueprint de serviço: Roberto Santos.",
    fileType: "mmd"
  },

  // === 02. Personas e UX - Cooperativas ===
  {
    name: "Jornada Consórcio Digital",
    path: "02_Personas_UX/Cooperativas/jornada_consorcio_digital.mmd",
    category: "02. Personas e UX - Cooperativas",
    description: "Jornada do usuário: consórcio digital.",
    fileType: "mmd"
  },
  {
    name: "Jornada Grande Cooperativa",
    path: "02_Personas_UX/Cooperativas/jornada_grande_cooperativa.mmd",
    category: "02. Personas e UX - Cooperativas",
    description: "Jornada do usuário: grande cooperativa.",
    fileType: "mmd"
  },
  {
    name: "Jornada Pequena Cooperativa",
    path: "02_Personas_UX/Cooperativas/jornada_pequena_cooperativa.mmd",
    category: "02. Personas e UX - Cooperativas",
    description: "Jornada do usuário: pequena cooperativa.",
    fileType: "mmd"
  },
  {
    name: "Service Blueprint Consórcio Digital",
    path: "02_Personas_UX/Cooperativas/service_blueprint_consorcio_digital.mmd",
    category: "02. Personas e UX - Cooperativas",
    description: "Blueprint de serviço: consórcio digital.",
    fileType: "mmd"
  },
  {
    name: "Service Blueprint Grande Cooperativa",
    path: "02_Personas_UX/Cooperativas/service_blueprint_grande_cooperativa.mmd",
    category: "02. Personas e UX - Cooperativas",
    description: "Blueprint de serviço: grande cooperativa.",
    fileType: "mmd"
  },
  {
    name: "Service Blueprint Pequena Cooperativa",
    path: "02_Personas_UX/Cooperativas/service_blueprint_pequena_cooperativa.mmd",
    category: "02. Personas e UX - Cooperativas",
    description: "Blueprint de serviço: pequena cooperativa.",
    fileType: "mmd"
  },

  // === 02. Personas e UX - Documentos Gerais ===
  {
    name: "Personas Compiler",
    path: "02_Personas_UX/personasCompiler.md",
    category: "02. Personas e UX - Documentos Gerais",
    description: "Ferramenta de compilação de personas.",
    fileType: "md"
  },
  {
    name: "User Stories Global Coffee",
    path: "02_Personas_UX/user_stories_global_coffee.md",
    category: "02. Personas e UX - Documentos Gerais",
    description: "Jornada do usuário: user stories do projeto.",
    fileType: "md"
  },
  {
    name: "User Stories Global Coffee (HTML)",
    path: "02_Personas_UX/user_stories_global_coffee_tmp.html",
    category: "02. Personas e UX - Documentos Gerais",
    description: "Jornada do usuário: user stories em HTML.",
    fileType: "html"
  },

  // === 03. Funcionalidades do Sistema - Alertas Climáticos ===
  {
    name: "Alertas Clima",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/alertas_clima.md",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Especificação funcional dos alertas climáticos.",
    fileType: "md"
  },
  {
    name: "Alertas Clima MMD",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/alertas_clima.mmd",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Diagrama de sistema dos alertas climáticos.",
    fileType: "mmd"
  },
  {
    name: "Alertas Clima SVG",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/alertas_clima.svg",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Diagrama SVG dos alertas climáticos.",
    fileType: "svg"
  },
  {
    name: "Alertas Clima 1",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/alertas_clima_1.mmd",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Diagrama de sistema: alertas clima 1.",
    fileType: "mmd"
  },
  {
    name: "Alertas Clima 2",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/alertas_clima_2.mmd",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Diagrama de sistema: alertas clima 2.",
    fileType: "mmd"
  },
  {
    name: "Alertas Clima 3",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/alertas_clima_3.mmd",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Diagrama de sistema: alertas clima 3.",
    fileType: "mmd"
  },
  {
    name: "Alertas Clima Detalhado Cooperativa",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/alertas_clima_detalhado_cooperativa.md",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Especificação funcional detalhada para cooperativa.",
    fileType: "md"
  },
  {
    name: "Alertas Clima Detalhado Produtor",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/alertas_clima_detalhado_produtor.md",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Especificação funcional detalhada para produtor.",
    fileType: "md"
  },
  {
    name: "Alertas Clima Detalhado Trader",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/alertas_clima_detalhado_trader.md",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Especificação funcional detalhada para trader.",
    fileType: "md"
  },
  {
    name: "Diagrama Completo",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/diagrama_completo.md",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Diagrama completo do sistema de alertas climáticos.",
    fileType: "md"
  },
  {
    name: "Diagrama Integrações",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/diagrama_integracoes.md",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Diagrama de integrações do sistema de alertas.",
    fileType: "md"
  },
  {
    name: "Diagrama Interações Perfis",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/diagrama_interacoes_perfis.md",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Diagrama de interações entre perfis no sistema de alertas.",
    fileType: "md"
  },
  {
    name: "Diagrama Predição Captação",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/diagrama_predicao_captacao.md",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Diagrama de predição de captação.",
    fileType: "md"
  },
  {
    name: "Documentação Final Alertas Climáticos",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/Documentacao_Final_Alertas_Climaticos_Simplificados.md",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Documentação técnica final dos alertas climáticos.",
    fileType: "md"
  },
  {
    name: "Requisitos Alertas Climáticos Simplificados",
    path: "03_Funcionalidades_Sistema/Alertas_Climaticos/Requisitos_Alertas_Climaticos_Simplificados.md",
    category: "03. Funcionalidades do Sistema - Alertas Climáticos",
    description: "Especificação funcional dos requisitos de alertas climáticos.",
    fileType: "md"
  },

  // === 03. Funcionalidades do Sistema - APIs e Integrações ===
  {
    name: "Inventário Documentação APIs",
    path: "03_Funcionalidades_Sistema/APIs_Integracoes/Inventario_Documentacao_APIs_GlobalCoffee.md",
    category: "03. Funcionalidades do Sistema - APIs e Integrações",
    description: "Documentação técnica do inventário de APIs.",
    fileType: "md"
  },
  {
    name: "Tabela APIs KPIs GlobalCoffee",
    path: "03_Funcionalidades_Sistema/APIs_Integracoes/Tabela_APIs_KPIs_GlobalCoffee.md",
    category: "03. Funcionalidades do Sistema - APIs e Integrações",
    description: "Documentação técnica da tabela de APIs e KPIs.",
    fileType: "md"
  },

  // === 03. Funcionalidades do Sistema - KPIs Dashboard ===
  {
    name: "KPIs Dashboard Cooperativa",
    path: "03_Funcionalidades_Sistema/KPIs_Dashboard/KPIs_Dashboard_Cooperativa_Global_Coffee.md",
    category: "03. Funcionalidades do Sistema - KPIs Dashboard",
    description: "Especificação funcional do dashboard de KPIs para cooperativa.",
    fileType: "md"
  },

  // === 03. Funcionalidades do Sistema - Relatórios Gerais ===
  {
    name: "Relatório Funcionalidades Personas",
    path: "03_Funcionalidades_Sistema/Relatorio_Funcionalidades_Personas_GlobalCoffee.md",
    category: "03. Funcionalidades do Sistema - Relatórios Gerais",
    description: "Especificação funcional das funcionalidades por persona.",
    fileType: "md"
  },

  // === 04. Documentação Técnica - Arquitetura ===
  {
    name: "Diagrama Fases Duplo Diamante",
    path: "04_Documentacao_Tecnica/Arquitetura/diagrama_fases_duplo_diamante.md",
    category: "04. Documentação Técnica - Arquitetura",
    description: "Documentação técnica do diagrama duplo diamante.",
    fileType: "md"
  },
  {
    name: "Duplo Diamante GlobalCoffee",
    path: "04_Documentacao_Tecnica/Arquitetura/duplo_diamante_globalcoffee.md",
    category: "04. Documentação Técnica - Arquitetura",
    description: "Arquitetura de sistema duplo diamante do projeto.",
    fileType: "md"
  },
  {
    name: "Mapeamento Pivotagens Duplo Diamante",
    path: "04_Documentacao_Tecnica/Arquitetura/mapeamento_pivotagens_duplo_diamante.md",
    category: "04. Documentação Técnica - Arquitetura",
    description: "Arquitetura de sistema: mapeamento de pivotagens.",
    fileType: "md"
  },

  // === 04. Documentação Técnica - Documentos Técnicos Gerais ===
  {
    name: "Análise Completa de Dados",
    path: "04_Documentacao_Tecnica/Analise_completa_de_dados.md",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Análise técnica completa de dados do projeto.",
    fileType: "md"
  },
  {
    name: "Análise do Fluxo Ideal de Leitura",
    path: "04_Documentacao_Tecnica/anlise_do_fluxo_ideal_de_leitura_da_pgna_features_2025-08-25T11-32-57.md",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Análise técnica do fluxo de leitura das funcionalidades.",
    fileType: "md"
  },
  {
    name: "CodeViz Diagram",
    path: "04_Documentacao_Tecnica/codeviz-diagram-2025-08-25T17-20-02.drawio",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Diagrama técnico do CodeViz.",
    fileType: "drawio"
  },
  {
    name: "Diagrama Corrigido",
    path: "04_Documentacao_Tecnica/diagrama_corrigido.mmd",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Diagrama técnico corrigido do sistema.",
    fileType: "mmd"
  },
  {
    name: "Documentos Relevantes Projeto",
    path: "04_Documentacao_Tecnica/Documentos_Relevantes_Projeto_GlobalCoffee.md",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Documentação técnica dos documentos relevantes do projeto.",
    fileType: "md"
  },
  {
    name: "Fluxo Leitura Produtor",
    path: "04_Documentacao_Tecnica/fluxo-leitura-produtor.txt",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Documentação técnica do fluxo de leitura do produtor.",
    fileType: "txt"
  },
  {
    name: "Mapeamento Forense Descobertas ABNT (DOCX)",
    path: "04_Documentacao_Tecnica/Mapeamento_Forense_Descobertas_GlobalCoffee_ABNT.docx",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Documentação técnica forense das descobertas (formato DOCX).",
    fileType: "docx"
  },
  {
    name: "Mapeamento Forense Descobertas ABNT (MD)",
    path: "04_Documentacao_Tecnica/Mapeamento_Forense_Descobertas_GlobalCoffee_ABNT.md",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Documentação técnica forense das descobertas (formato MD).",
    fileType: "md"
  },
  {
    name: "Organização Documentos GlobalCoffee",
    path: "04_Documentacao_Tecnica/Organizacao_Documentos_GlobalCoffee.md",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Documentação técnica da organização dos documentos.",
    fileType: "md"
  },
  {
    name: "Relatório Status Migração",
    path: "04_Documentacao_Tecnica/RELATORIO_STATUS_MIGRACAO_GLOBAL_COFFEE.md",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Documentação técnica do status da migração.",
    fileType: "md"
  },
  {
    name: "Template",
    path: "04_Documentacao_Tecnica/template.docx",
    category: "04. Documentação Técnica - Documentos Técnicos Gerais",
    description: "Template de documentação técnica.",
    fileType: "docx"
  },

  // === 05. Transcrições de Entrevistas - Comerciantes ===
  {
    name: "Compra do Café",
    path: "05_Transcricoes_Entrevistas/Comerciantes/Compra do café.docx",
    category: "05. Transcrições de Entrevistas - Comerciantes",
    description: "Transcrição de entrevista sobre compra de café.",
    fileType: "docx"
  },
  {
    name: "Produção e Mercado do Café",
    path: "05_Transcricoes_Entrevistas/Comerciantes/Produção e Mercado do Café.docx",
    category: "05. Transcrições de Entrevistas - Comerciantes",
    description: "Transcrição de entrevista sobre produção e mercado.",
    fileType: "docx"
  },
  {
    name: "Resumo Executivo Reunião de Desenvolvimento",
    path: "05_Transcricoes_Entrevistas/Comerciantes/Resumo Executivo Reunião de Desenvolvimento.docx",
    category: "05. Transcrições de Entrevistas - Comerciantes",
    description: "Transcrição executiva da reunião de desenvolvimento.",
    fileType: "docx"
  },
  {
    name: "Comercialização e Política do Café",
    path: "05_Transcricoes_Entrevistas/Comerciantes/Comercialização e Política do Café/Comercialização e Política do Café.md",
    category: "05. Transcrições de Entrevistas - Comerciantes",
    description: "Transcrição de entrevista sobre comercialização e política.",
    fileType: "md"
  },

  // === 06. Dados Brutos - Coletas ===
  {
    name: "Export Data ZIP",
    path: "06_Dados_Brutos/Coletas/3f7566bc-1910-4ee1-b164-fd6842b4b01d_Export-e6922cb4-81fd-48e0-aa0b-750dc1fcae8b.zip",
    category: "06. Dados Brutos - Coletas",
    description: "Dados coletados em formato ZIP.",
    fileType: "zip"
  },
  {
    name: "Principais Empresas Consumidoras de Café Verde",
    path: "06_Dados_Brutos/Coletas/4--Principais empresas consumidoras de café verde.docx",
    category: "06. Dados Brutos - Coletas",
    description: "Dados coletados sobre empresas consumidoras de café.",
    fileType: "docx"
  },
  {
    name: "Principais Empresas Consumidoras de Café Verde [6]",
    path: "06_Dados_Brutos/Coletas/4--Principais empresas consumidoras de café verde[6].docx",
    category: "06. Dados Brutos - Coletas",
    description: "Base de dados sobre empresas consumidoras (versão 6).",
    fileType: "docx"
  },
  {
    name: "Conselho dos Exportadores de Café do Brasil",
    path: "06_Dados_Brutos/Coletas/Conselho dos Exportadores de Café do Brasil.docx",
    category: "06. Dados Brutos - Coletas",
    description: "Informações processadas do Conselho dos Exportadores.",
    fileType: "docx"
  },
  {
    name: "Cooperativa de Guaxupé",
    path: "06_Dados_Brutos/Coletas/COOPERATIVA DE GUAXUPÉ.docx",
    category: "06. Dados Brutos - Coletas",
    description: "Dados coletados da Cooperativa de Guaxupé.",
    fileType: "docx"
  },
  {
    name: "Empresas Mundiais de Café",
    path: "06_Dados_Brutos/Coletas/EMPRESAS MUNDIAIS DE CAFÉ (2).docx",
    category: "06. Dados Brutos - Coletas",
    description: "Base de dados de empresas mundiais de café.",
    fileType: "docx"
  },
  {
    name: "Importantes Contatos na Área do Café",
    path: "06_Dados_Brutos/Coletas/IMPORTANTES CONTATOS NA ÁREA DO CAFÉ.docx",
    category: "06. Dados Brutos - Coletas",
    description: "Informações processadas de contatos importantes do setor cafeeiro.",
    fileType: "docx"
  },
  {
    name: "Relatório de Coleta de Dados",
    path: "06_Dados_Brutos/Coletas/Relatório de Coleta de Dados.docx",
    category: "06. Dados Brutos - Coletas",
    description: "Dados coletados em relatório consolidado.",
    fileType: "docx"
  },

  // === 06. Dados Brutos - Vectorizados ===
  {
    name: "Docs Index",
    path: "06_Dados_Brutos/Vectorizados/docs_index.json",
    category: "06. Dados Brutos - Vectorizados",
    description: "Base de dados vetorizada do índice de documentos.",
    fileType: "json"
  },
  {
    name: "Markdown Guide Vectorized",
    path: "06_Dados_Brutos/Vectorizados/markdown_guide_vectorized.json",
    category: "06. Dados Brutos - Vectorizados",
    description: "Informações processadas do guia Markdown vetorizado.",
    fileType: "json"
  },
  {
    name: "Mermaid Docs Vectorized",
    path: "06_Dados_Brutos/Vectorizados/mermaid_docs_vectorized.json",
    category: "06. Dados Brutos - Vectorizados",
    description: "Base de dados vetorizada da documentação Mermaid.",
    fileType: "json"
  },

  // === 07. Apresentações e Relatórios - Executivos ===
  {
    name: "Apresentação GlobalCoffe Duplo Diamante",
    path: "07_Apresentacoes_Relatorios/Executivos/Apresentacao_GlobalCoffe_Duplo_Diamante.pptx",
    category: "07. Apresentações e Relatórios - Executivos",
    description: "Apresentação executiva do projeto duplo diamante.",
    fileType: "pptx"
  },
  {
    name: "Pivotagens Estratégicas GlobalCoffee",
    path: "07_Apresentacoes_Relatorios/Executivos/pivotagens_estrategicas_globalcoffee.md",
    category: "07. Apresentações e Relatórios - Executivos",
    description: "Apresentação executiva das pivotagens estratégicas.",
    fileType: "md"
  },
  {
    name: "Resumo Executivo Pivotagens",
    path: "07_Apresentacoes_Relatorios/Executivos/resumo_executivo_pivotagens_globalcoffee.md",
    category: "07. Apresentações e Relatórios - Executivos",
    description: "Relatório técnico executivo das pivotagens.",
    fileType: "md"
  },
  {
    name: "Síntese Integrada GlobalCoffee",
    path: "07_Apresentacoes_Relatorios/Executivos/sintese_integrada_globalcoffee.md",
    category: "07. Apresentações e Relatórios - Executivos",
    description: "Documento estratégico da síntese integrada.",
    fileType: "md"
  },
  {
    name: "Síntese Integrada GlobalCoffee Revisada",
    path: "07_Apresentacoes_Relatorios/Executivos/sintese_integrada_globalcoffee_revisada.md",
    category: "07. Apresentações e Relatórios - Executivos",
    description: "Documento estratégico da síntese revisada.",
    fileType: "md"
  },

  // === 07. Apresentações e Relatórios - Técnicos ===
  {
    name: "Análise Sprint 2",
    path: "07_Apresentacoes_Relatorios/Tecnicos/analise sprint 2.md",
    category: "07. Apresentações e Relatórios - Técnicos",
    description: "Relatório técnico da análise da Sprint 2.",
    fileType: "md"
  },
  {
    name: "Cronograma Duplo Diamante Coffee AI",
    path: "07_Apresentacoes_Relatorios/Tecnicos/Cronograma Duplo Diamante Coffee AI.pptx",
    category: "07. Apresentações e Relatórios - Técnicos",
    description: "Apresentação técnica do cronograma duplo diamante.",
    fileType: "pptx"
  },
  {
    name: "Divisão Agrícola da Bayer - Farmer Voice",
    path: "07_Apresentacoes_Relatorios/Tecnicos/DIVISÃO AGRÍCOLA DA BAYER; FARMER VOICE.docx",
    category: "07. Apresentações e Relatórios - Técnicos",
    description: "Documento estratégico sobre a divisão agrícola da Bayer.",
    fileType: "docx"
  },
  {
    name: "Sistema de Alertas 24h",
    path: "07_Apresentacoes_Relatorios/Tecnicos/Sistema de Alertas 24h.docx",
    category: "07. Apresentações e Relatórios - Técnicos",
    description: "Relatório técnico do sistema de alertas 24h.",
    fileType: "docx"
  }
];
  // ...continuação das categorias seguintes.