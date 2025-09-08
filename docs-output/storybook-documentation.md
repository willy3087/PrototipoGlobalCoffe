# GlobalCoffee Design System - Documentação Completa

*Documentação gerada automaticamente em 05/09/2025*

## Sumário

- [Bem-vindo](#bem-vindo)
  - [Welcome](#welcome)
- [Páginas](#pginas)
  - [Pricing](#pricing)
  - [Negocios2](#negocios2)
  - [KPIsProdutor](#kpisprodutor)
  - [Settings](#settings)
  - [Dashboard](#dashboard)
  - [Home](#home)
  - [Features](#features)
  - [Login](#login)
- [Layout e Navegação](#layout-e-navegao)
  - [PageHeader](#pageheader)
  - [Layout](#layout)
- [Componentes UI](#componentes-ui)
  - [NewsCard](#newscard)
  - [KPICard](#kpicard)
  - [BaseComponents](#basecomponents)
  - [DashboardKPIs](#dashboardkpis)
  - [ComponentOverview](#componentoverview)
- [Componentes Common](#componentes-common)
  - [StatusPill](#statuspill)
  - [SegmentedBar](#segmentedbar)
  - [BackgroundImageWithFallback](#backgroundimagewithfallback)
  - [StatusTag](#statustag)
  - [ImageWithFallback](#imagewithfallback)
- [Componentes Home](#componentes-home)
  - [StatsBar](#statsbar)
  - [HeroSection](#herosection)
  - [FeaturesSection](#featuressection)
  - [NewsSection](#newssection)
  - [CTASection](#ctasection)
- [Ícones](#cones)
  - [WeatherIcons](#weathericons)
  - [CustomIcons](#customicons)
- [Tokens de Design](#tokens-de-design)
  - [UseCases](#usecases)
  - [DesignTokens](#designtokens)

---

## Bem-vindo

### Welcome

**Descrição:** Página de boas-vindas do Storybook da GlobalCoffee

**Arquivo:** `src/stories/Welcome.stories.tsx`

**Variações disponíveis:**
- Default

![Welcome](screenshots/Welcome.png)

---

## Páginas

### Pricing

**Descrição:** Página de preços e planos da plataforma, com opções para diferentes tipos de produtores.

**Arquivo:** `src/pages/Pricing.stories.tsx`

**Variações disponíveis:**
- Default
- Mobile
- Tablet

![Pricing](screenshots/Pricing.png)

---

### Negocios2

**Descrição:** Página de negócios avançada com KPIs detalhados, simulações de preços e análises de mercado para produtores.

**Arquivo:** `src/pages/Negocios2.stories.tsx`

**Variações disponíveis:**
- Default
- Mobile
- Tablet

![Negocios2](screenshots/Negocios2.png)

---

### KPIsProdutor

**Descrição:** Dashboard especializado para produtores de café com KPIs específicos, análise de preços, cenários de mercado e recomendações de canais de venda.

**Arquivo:** `src/pages/KPIsProdutor.stories.tsx`

**Variações disponíveis:**
- Default
- MobileView
- TabletView

![KPIsProdutor](screenshots/KPIsProdutor.png)

---

### Settings

**Descrição:** Página de configurações do sistema com abas para perfil, APIs, notificações, preferências e dados do produtor.

**Arquivo:** `src/pages/Settings.stories.tsx`

**Variações disponíveis:**
- Default
- ProfileTab
- APIsTab
- NotificationsTab
- PreferencesTab
- ProducerDataTab
- Mobile
- Tablet

![Settings](screenshots/Settings.png)

---

### Dashboard

**Descrição:** Dashboard principal para usuários logados, com métricas detalhadas, gráficos e ferramentas de análise do mercado de café.

**Arquivo:** `src/pages/Dashboard.stories.tsx`

**Variações disponíveis:**
- Default
- MobileView

![Dashboard](screenshots/Dashboard.png)

---

### Home

**Descrição:** Página inicial do sistema Global Coffee com dashboard, estatísticas, notícias e seção hero.

**Arquivo:** `src/pages/Home.stories.tsx`

**Variações disponíveis:**
- Default
- MobileView
- TabletView

![Home](screenshots/Home.png)

---

### Features

**Descrição:** Página de funcionalidades do sistema Global Coffee, apresentando todas as características e benefícios da plataforma.

**Arquivo:** `src/pages/Features.stories.tsx`

**Variações disponíveis:**
- Default
- MobileView

![Features](screenshots/Features.png)

---

### Login

**Descrição:** Página de login do sistema Global Coffee com autenticação de usuários e opções de acesso.

**Arquivo:** `src/pages/Login.stories.tsx`

**Variações disponíveis:**
- Default
- MobileView

![Login](screenshots/Login.png)

---

## Layout e Navegação

### PageHeader

**Descrição:** Cabeçalho de página com breadcrumbs automáticos, título, subtítulo e ações opcionais.

**Arquivo:** `src/components/PageHeader.stories.tsx`

**Variações disponíveis:**
- Basic
- WithIcon
- WithActions
- WithFilters
- Complete
- CustomBreadcrumbs
- LongTitle
- Mobile
- NoSubtitle

**Propriedades configuráveis:**
- `title`
- `control`

![PageHeader](screenshots/PageHeader.png)

---

### Layout

**Descrição:** Layout principal da aplicação com header fixo, navegação, menu do usuário e footer.

**Arquivo:** `src/components/Layout.stories.tsx`

**Variações disponíveis:**
- Default
- LongContentScroll
- MinimalContentLayout
- EmptyLayout
- Mobile
- Tablet
- DashboardExample

**Propriedades configuráveis:**
- `children`
- `control`

![Layout](screenshots/Layout.png)

---

## Componentes UI

### NewsCard

**Descrição:** Card versátil para exibir notícias com diferentes layouts, tags, métricas de engajamento e ações.

**Arquivo:** `src/components/ui/NewsCard.stories.tsx`

**Variações disponíveis:**
- Default
- AllVariants
- WithDifferentCategories
- LoadingStates
- WithoutImage
- WithHighEngagement
- CoffeeNewsFeed

**Propriedades configuráveis:**
- `variant`

![NewsCard](screenshots/NewsCard.png)

---

### KPICard

**Descrição:** Componente versátil para exibir KPIs e métricas importantes com diferentes variações de layout e funcionalidades.

**Arquivo:** `src/components/ui/KPICard.stories.tsx`

**Variações disponíveis:**
- Default
- AllVariants
- AllSizes
- WithStatus
- WithProgress
- LoadingState
- CoffeeMarketDashboard

**Propriedades configuráveis:**
- `variant`

![KPICard](screenshots/KPICard.png)

---

### BaseComponents

**Descrição:** Componentes base reutilizáveis da aplicação GlobalCoffee utilizando Chakra UI.

**Arquivo:** `src/components/ui/BaseComponents.stories.tsx`

**Variações disponíveis:**
- ButtonDefault
- ButtonStates
- CardDefault
- CardVariants
- GridDefault
- TableDefault
- ModalExample
- CompositeExample

**Propriedades configuráveis:**
- `disabled`

![BaseComponents](screenshots/BaseComponents.png)

---

### DashboardKPIs

**Descrição:** Dashboard principal com KPIs do mercado de café, incluindo dados climáticos, notícias e mapas interativos.

**Arquivo:** `src/components/DashboardKPIs.stories.tsx`

**Variações disponíveis:**
- Default
- LoadingState

![DashboardKPIs](screenshots/DashboardKPIs.png)

---

### ComponentOverview

**Descrição:** Visão geral de todos os componentes disponíveis no Design System Global Coffee.

**Arquivo:** `src/stories/ComponentOverview.stories.tsx`

**Variações disponíveis:**
- AllComponents

![ComponentOverview](screenshots/ComponentOverview.png)

---

## Componentes Common

### StatusPill

**Descrição:** Pills são indicadores visuais para status, prioridade e relevância. Possuem formato arredondado com fundos suaves e bordas sutis.

**Arquivo:** `src/components/common/StatusPill.stories.tsx`

**Variações disponíveis:**
- Default
- AllVariants
- AllSizes
- AllStyles
- HelperFunctions
- CoffeeMarketExample

**Propriedades configuráveis:**
- `variant`

![StatusPill](screenshots/StatusPill.png)

---

### SegmentedBar

**Descrição:** Barra segmentada para visualizar dados proporcionais, com suporte a duas variantes: default (progresso) e impact (fatores de impacto).

**Arquivo:** `src/components/common/SegmentedBar.stories.tsx`

**Variações disponíveis:**
- Default
- Progress
- ImpactFactors
- MinimalStyle
- TallBar
- TwoSegments
- PartialProgress
- CoffeeQuality
- Comparison
- DifferentHeights

**Propriedades configuráveis:**
- `data`
- `control`

![SegmentedBar](screenshots/SegmentedBar.png)

---

### BackgroundImageWithFallback

**Descrição:** Componente que aplica imagem de fundo com fallback automático para cor sólida quando a imagem falha, com suporte a overlay gradiente.

**Arquivo:** `src/components/common/BackgroundImageWithFallback.stories.tsx`

**Variações disponíveis:**
- ValidImage
- InvalidImage
- NoImage
- WithOverlay
- DarkOverlay
- ColorfulGradient
- SmallBox
- CustomFallback
- MultipleBoxes

**Propriedades configuráveis:**
- `imageUrl`
- `control`

![BackgroundImageWithFallback](screenshots/BackgroundImageWithFallback.png)

---

### StatusTag

**Descrição:** Tags são para categorias, tipos e labels. Possuem formato levemente arredondado, fundo sólido e sem bordas para diferenciá-los dos pills.

**Arquivo:** `src/components/common/StatusTag.stories.tsx`

**Variações disponíveis:**
- Default
- AllCategories
- AllSizes
- HelperFunction
- CoffeeMarketExample

**Propriedades configuráveis:**
- `category`

![StatusTag](screenshots/StatusTag.png)

---

### ImageWithFallback

**Descrição:** Componente de imagem que exibe fallback automaticamente quando a imagem falha ao carregar, com loading spinner e texto customizável.

**Arquivo:** `src/components/common/ImageWithFallback.stories.tsx`

**Variações disponíveis:**
- ValidImage
- InvalidImage
- NoSource
- CustomFallbackText
- Square
- Circle
- Large
- Small
- Gallery
- DifferentSizes

**Propriedades configuráveis:**
- `src`
- `control`

![ImageWithFallback](screenshots/ImageWithFallback.png)

---

## Componentes Home

### StatsBar

**Descrição:** Barra de estatísticas com métricas principais do mercado de café, incluindo preços, tendências e dados climáticos.

**Arquivo:** `src/components/home/StatsBar.stories.tsx`

**Variações disponíveis:**
- Default
- PositiveTrends
- NegativeTrends
- TwoColumns
- MobileView

![StatsBar](screenshots/StatsBar.png)

---

### HeroSection

**Descrição:** Seção hero da página inicial com imagens rotativas, formulário de busca e chamadas para ação.

**Arquivo:** `src/components/home/HeroSection.stories.tsx`

**Variações disponíveis:**
- Default
- WithSearchQuery
- MobileView

**Propriedades configuráveis:**
- `searchQuery`

![HeroSection](screenshots/HeroSection.png)

---

### FeaturesSection

**Descrição:** Seção de recursos da página inicial, destacando as principais funcionalidades da plataforma.

**Arquivo:** `src/components/home/FeaturesSection.stories.tsx`

**Variações disponíveis:**
- Default
- TwoFeatures
- SingleFeature
- Mobile
- Tablet

**Propriedades configuráveis:**
- `features`
- `control`

![FeaturesSection](screenshots/FeaturesSection.png)

---

### NewsSection

**Descrição:** Seção de notícias da página inicial, exibindo as últimas novidades do setor cafeeiro com filtros por categoria.

**Arquivo:** `src/components/home/NewsSection.stories.tsx`

**Variações disponíveis:**
- Default
- FewItems
- Mobile
- Tablet
- Empty

**Propriedades configuráveis:**
- `newsItems`
- `control`

![NewsSection](screenshots/NewsSection.png)

---

### CTASection

**Descrição:** Seção de call-to-action da página inicial, incentivando o usuário a começar o teste grátis ou falar com um especialista.

**Arquivo:** `src/components/home/CTASection.stories.tsx`

**Variações disponíveis:**
- Default
- Mobile
- Tablet

![CTASection](screenshots/CTASection.png)

---

## Ícones

### WeatherIcons

**Descrição:** Coleção de ícones relacionados ao clima para uso no sistema de monitoramento meteorológico do Global Coffee.

**Arquivo:** `src/components/icons/WeatherIcons.stories.tsx`

**Variações disponíveis:**
- AllWeatherIcons
- WeatherIconSizes
- WeatherIconColors
- WeatherIconHelper
- CoffeeClimateApplication

![WeatherIcons](screenshots/WeatherIcons.png)

---

### CustomIcons

**Descrição:** Coleção de ícones customizados para uso específico no sistema Global Coffee, incluindo ícones relacionados ao mercado, clima e café.

**Arquivo:** `src/components/icons/CustomIcons.stories.tsx`

**Variações disponíveis:**
- AllCustomIcons
- IconSizes
- IconColors
- CoffeeMarketApplication

![CustomIcons](screenshots/CustomIcons.png)

---

## Tokens de Design

### UseCases

**Descrição:** Casos de uso validados durante a fase Discovery com produtores, cooperativas e traders do mercado de café.

**Arquivo:** `src/stories/UseCases.stories.tsx`

**Variações disponíveis:**
- JoseSilvaJourney
- ProducerDashboard
- ClimateDashboard

![UseCases](screenshots/UseCases.png)

---

### DesignTokens

**Descrição:** Sistema completo de design tokens: cores, tipografia, espaçamentos e elevações do Global Coffee.

**Arquivo:** `src/stories/DesignTokens.stories.tsx`

**Variações disponíveis:**
- ColorSystem
- Typography
- Spacing
- Shadows

![DesignTokens](screenshots/DesignTokens.png)

---

