# PrototipoGlobalCoffe

Protótipo de plataforma digital para análise, visualização e gestão de dados do mercado global de café. O projeto integra dashboards, visualização de KPIs, análise de documentos, wireframes e módulos de pesquisa, visando apoiar cooperativas, produtores, traders e stakeholders do setor cafeeiro.

## Tecnologias Principais

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) (build e dev server)
- [Chakra UI](https://chakra-ui.com/) e [MUI](https://mui.com/) (componentes visuais)
- [Leaflet](https://leafletjs.com/) (mapas)
- [Chart.js](https://www.chartjs.org/) (gráficos)
- [Vitest](https://vitest.dev/) (testes)
- [Storybook](https://storybook.js.org/) (documentação de componentes)
- Docker e Docker Compose (opcional)

## Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18.x
- [npm](https://www.npmjs.com/) >= 9.x ou [yarn](https://yarnpkg.com/) (opcional)
- [Docker](https://www.docker.com/) (opcional, para rodar via container)

## Instalação Local

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/seu-repo.git
   cd seu-repo
   ```
2. Instale as dependências:
   ```bash
   npm install
   # ou
   yarn install
   ```

## Rodando Localmente

Para iniciar o servidor de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
```
O app estará disponível em [http://localhost:5173](http://localhost:5173) (porta padrão do Vite).

## Build de Produção

Para gerar o build otimizado:
```bash
npm run build
# ou
yarn build
```
Os arquivos finais ficarão na pasta `dist/`.

## Rodando com Docker

1. Build da imagem:
   ```bash
   docker build -t globalcoffe-app .
   ```
2. Rodando o container:
   ```bash
   docker run -p 5173:5173 globalcoffe-app
   ```
3. Ou usando Docker Compose:
   ```bash
   docker-compose up
   ```

## Rodando Testes

Execute os testes unitários com:
```bash
npm run test
# ou
yarn test
```
Para cobertura de testes:
```bash
npm run test:coverage
```

## Estrutura de Pastas

```
├── src/                  # Código-fonte principal (componentes, páginas, hooks, contextos)
│   ├── components/       # Componentes reutilizáveis
│   ├── pages/            # Páginas do app
│   ├── contexts/         # Contextos React (ex: Auth, Theme)
│   ├── assets/           # Imagens e recursos estáticos
│   ├── styles/           # Estilos globais e temas
│   └── utils/            # Funções utilitárias
├── public/               # Arquivos públicos e wireframes HTML
├── scripts/              # Scripts auxiliares (build, screenshots, conversão)
├── doc/                  # Documentação técnica, pesquisas e relatórios
├── docs-output/          # Documentação gerada e wireframes
├── Dockerfile            # Build Docker
├── docker-compose.yml    # Orquestração Docker
├── package.json          # Dependências e scripts
├── vite.config.ts        # Configuração do Vite
└── README.md             # Este arquivo
```

## Documentação e Referências

- Documentação técnica: veja a pasta [`doc/`](doc/)
- Wireframes e design system: veja [`docs-output/`](docs-output/)
- Relatórios e pesquisas: veja [`doc/01_Pesquisas_Mercado/`](doc/01_Pesquisas_Mercado/)

---

Projeto desenvolvido para estudos, prototipagem e validação de ideias no contexto do mercado global de café.  
Para dúvidas ou contribuições, abra uma issue ou envie um pull request.
