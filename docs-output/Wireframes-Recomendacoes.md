# Recomendações para Wireframes Fidedignos com Barra Fixa (PageHeader) e Navegação Funcional

## Contexto
Para garantir que os wireframes estáticos HTML estejam sempre com a barra superior (PageHeader) presente e a navegação entre eles seja funcional em produção, sem perder fidelidade visual, siga as recomendações abaixo.

---

## 1. Solução Recomendada: Integração via Iframe em SPA React

- **Crie páginas React específicas para cada wireframe**, utilizando o layout global (`Layout`) e o cabeçalho (`PageHeader`).
- **Incorpore o wireframe HTML original via `<iframe>`** dentro da página React, garantindo fidelidade visual total.
- **Exemplo implementado:** [`src/pages/WireframeDashboardKPIs.tsx`](src/pages/WireframeDashboardKPIs.tsx:1)
- **Vantagens:**
  - O header do site permanece sempre visível.
  - A navegação entre wireframes pode ser feita via rotas SPA, sem reload.
  - O wireframe é exibido exatamente como no HTML original, sem alterações visuais.

---

## 2. Como adicionar novos wireframes

1. Crie um novo arquivo em `src/pages/`, por exemplo: `WireframeNome.tsx`.
2. Use o padrão abaixo:
   ```tsx
   import React from "react";
   import Layout from "../components/Layout";
   import PageHeader from "../components/PageHeader";

   const WireframeNome: React.FC = () => (
     <Layout>
       <PageHeader title="Wireframe: Nome" />
       <div style={{ width: "100%", height: "80vh", border: "1px solid #ccc", borderRadius: 8, overflow: "hidden", background: "#fff" }}>
         <iframe
           src="/wire/nome_do_wireframe.html"
           title="Wireframe Nome"
           width="100%"
           height="100%"
           style={{ border: "none", minHeight: 600 }}
           sandbox="allow-same-origin allow-scripts allow-forms"
         />
       </div>
     </Layout>
   );
   export default WireframeNome;
   ```
3. Adicione a rota correspondente no seu sistema de rotas React.

---

## 3. Alternativa para HTML puro

- Caso precise manter HTML puro, replique o header manualmente em todos os arquivos ou use JS para carregar dinamicamente.
- **Limitação:** Não há navegação SPA, a barra pode "piscar" e não há integração com o restante do app.

---

## 4. Observações Finais

- O uso de iframe garante 100% de fidelidade visual, inclusive para wireframes feitos em ferramentas externas.
- O header e a navegação SPA do app React permanecem sempre presentes, melhorando a experiência do usuário.
- Para wireframes interativos, avalie se há necessidade de permissões extras no atributo `sandbox` do iframe.

---

## Exemplo implementado

Veja [`src/pages/WireframeDashboardKPIs.tsx`](src/pages/WireframeDashboardKPIs.tsx:1) para referência.

---