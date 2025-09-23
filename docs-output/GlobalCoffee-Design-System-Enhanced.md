# 📚 GlobalCoffee Design System
## Documentação Completa dos Componentes

<div style="text-align: center; color: #666; font-style: italic; margin: 20px 0;">
Documentação gerada automaticamente em terça-feira, 23 de setembro de 2025
</div>

---

## 🎯 Sobre este Documento

Este documento contém a documentação completa de todos os componentes do **GlobalCoffee Design System**, uma plataforma desenvolvida especificamente para produtores de café brasileiros. 

### 📊 Estatísticas do Projeto

- **Total de Componentes**: 30
- **Categorias**: 8
- **Framework**: React 18 + TypeScript
- **UI Library**: Chakra UI
- **Build Tool**: Vite

### 🎨 Princípios de Design

1. **Simplicidade Rural**: Interface clara e intuitiva para uso no campo
2. **Responsividade**: Otimizado para dispositivos móveis e desktop  
3. **Acessibilidade**: Compatível com leitores de tela e navegação por teclado
4. **Identidade Visual**: Paleta inspirada no universo do café

---

## 📑 Índice

### 🏠 Introdução
- [Welcome](#welcome)

### 🎨 Tokens de Design
- [DesignTokens](#designtokens)
- [UseCases](#usecases)

### 🧩 Componentes UI
- [BaseComponents](#basecomponents)
- [ComponentOverview](#componentoverview)
- [DashboardKPIs](#dashboardkpis)
- [KPICard](#kpicard)
- [NewsCard](#newscard)

### 🔧 Componentes Common
- [BackgroundImageWithFallback](#backgroundimagewithfallback)
- [ImageWithFallback](#imagewithfallback)
- [SegmentedBar](#segmentedbar)
- [StatusPill](#statuspill)
- [StatusTag](#statustag)

### 🏡 Componentes Home
- [CTASection](#ctasection)
- [FeaturesSection](#featuressection)
- [HeroSection](#herosection)
- [NewsSection](#newssection)
- [StatsBar](#statsbar)

### 🎯 Ícones
- [CustomIcons](#customicons)
- [WeatherIcons](#weathericons)

### 🧭 Layout e Navegação
- [Layout](#layout)
- [PageHeader](#pageheader)

### 📄 Páginas
- [Dashboard](#dashboard)
- [Features](#features)
- [Home](#home)
- [KPIsProdutor](#kpisprodutor)
- [Login](#login)
- [Negocios2](#negocios2)
- [Pricing](#pricing)
- [Settings](#settings)

---

## 📖 Componentes Detalhados

## 🏠 Introdução

Componentes de apresentação e boas-vindas do sistema.

### Welcome

> **Página de boas-vindas do Storybook da GlobalCoffee**

**📁 Localização**: `src/stories/Welcome.stories.tsx`

**🔌 Dependências**: Chakra UI

**🎭 Variações Disponíveis**:
- **Página de Boas-vindas**: Default

**💡 Exemplo de Uso**:

```tsx
import Welcome from './stories/Welcome';

// Implementação básica
<Welcome  />
```

---

## 🎨 Tokens de Design

Elementos fundamentais do design system como cores, tipografia e espaçamentos.

### DesignTokens

> **Sistema completo de design tokens: cores, tipografia, espaçamentos e elevações do Global Coffee.**

**📁 Localização**: `src/stories/DesignTokens.stories.tsx`

**🔌 Dependências**: Chakra UI, Theme Context

**🎭 Variações Disponíveis**:
- **ColorSystem**: ColorSystem
- **Typography**: Typography
- **Spacing**: Spacing
- **Shadows**: Shadows

**💡 Exemplo de Uso**:

```tsx
import DesignTokens from './stories/DesignTokens';

// Implementação básica
<DesignTokens  />
```

---

### UseCases

> **Casos de uso validados durante a fase Discovery com produtores, cooperativas e traders do mercado de café.**

**📁 Localização**: `src/stories/UseCases.stories.tsx`

**🔌 Dependências**: Chakra UI, Theme Context

**🎭 Variações Disponíveis**:
- **JoseSilvaJourney**: JoseSilvaJourney
- **ProducerDashboard**: ProducerDashboard
- **ClimateDashboard**: ClimateDashboard

**💡 Exemplo de Uso**:

```tsx
import UseCases from './stories/UseCases';

// Implementação básica
<UseCases  />
```

---

## 🧩 Componentes UI

Componentes de interface reutilizáveis como cards, botões e formulários.

### BaseComponents

> **Componentes base reutilizáveis da aplicação GlobalCoffee utilizando Chakra UI.**

**📁 Localização**: `src/components/ui/BaseComponents.stories.tsx`

**🎭 Variações Disponíveis**:
- **ButtonDefault**: ButtonDefault
- **ButtonStates**: ButtonStates
- **CardDefault**: CardDefault
- **CardVariants**: CardVariants
- **GridDefault**: GridDefault
- **TableDefault**: TableDefault
- **ModalExample**: ModalExample
- **CompositeExample**: CompositeExample

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `disabled` | Estado desabilitado do botão |

**💡 Exemplo de Uso**:

```tsx
import BaseComponents from './components/ui/BaseComponents';

// Implementação básica
<BaseComponents disabled={...} />
```

---

### ComponentOverview

> **Visão geral de todos os componentes disponíveis no Design System Global Coffee.**

**📁 Localização**: `src/stories/ComponentOverview.stories.tsx`

**🔌 Dependências**: Chakra UI, Theme Context

**🎭 Variações Disponíveis**:
- **AllComponents**: AllComponents

**💡 Exemplo de Uso**:

```tsx
import ComponentOverview from './stories/ComponentOverview';

// Implementação básica
<ComponentOverview  />
```

---

### DashboardKPIs

> **Dashboard principal com KPIs do mercado de café, incluindo dados climáticos, notícias e mapas interativos.**

**📁 Localização**: `src/components/DashboardKPIs.stories.tsx`

**🔌 Dependências**: Chakra UI

**🎭 Variações Disponíveis**:
- **Default**: Default
- **LoadingState**: LoadingState

**💡 Exemplo de Uso**:

```tsx
import DashboardKPIs from './components/DashboardKPIs';

// Implementação básica
<DashboardKPIs  />
```

---

### KPICard

> **Componente versátil para exibir KPIs e métricas importantes com diferentes variações de layout e funcionalidades.**

**📁 Localização**: `src/components/ui/KPICard.stories.tsx`

**🎭 Variações Disponíveis**:
- **Default**: Default
- **AllVariants**: AllVariants
- **AllSizes**: AllSizes
- **WithStatus**: WithStatus
- **WithProgress**: WithProgress
- **LoadingState**: LoadingState
- **CoffeeMarketDashboard**: CoffeeMarketDashboard

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `variant` | Variação do layout do card |

**💡 Exemplo de Uso**:

```tsx
import KPICard from './components/ui/KPICard';

// Implementação básica
<KPICard variant={...} />
```

---

### NewsCard

> **Card versátil para exibir notícias com diferentes layouts, tags, métricas de engajamento e ações.**

**📁 Localização**: `src/components/ui/NewsCard.stories.tsx`

**🎭 Variações Disponíveis**:
- **Default**: Default
- **AllVariants**: AllVariants
- **WithDifferentCategories**: WithDifferentCategories
- **LoadingStates**: LoadingStates
- **WithoutImage**: WithoutImage
- **WithHighEngagement**: WithHighEngagement
- **CoffeeNewsFeed**: CoffeeNewsFeed

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `variant` | Variante do layout do card |

**💡 Exemplo de Uso**:

```tsx
import NewsCard from './components/ui/NewsCard';

// Implementação básica
<NewsCard variant={...} />
```

---

## 🔧 Componentes Common

Utilitários e componentes auxiliares usados em toda a aplicação.

### BackgroundImageWithFallback

> **Componente que aplica imagem de fundo com fallback automático para cor sólida quando a imagem falha, com suporte a overlay gradiente.**

**📁 Localização**: `src/components/common/BackgroundImageWithFallback.stories.tsx`

**🔌 Dependências**: Chakra UI, Theme Context

**🎭 Variações Disponíveis**:
- **Imagem Válida**: ValidImage
- **Imagem Inválida (Fallback)**: InvalidImage
- **Sem Imagem (Fallback)**: NoImage
- **Com Overlay Gradiente**: WithOverlay
- **Overlay Escuro**: DarkOverlay
- **Gradiente Colorido**: ColorfulGradient
- **Caixa Pequena**: SmallBox
- **Fallback Personalizado**: CustomFallback
- **Múltiplas Caixas**: MultipleBoxes

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `imageUrl` | URL da imagem de fundo |

**💡 Exemplo de Uso**:

```tsx
import BackgroundImageWithFallback from './components/common/BackgroundImageWithFallback';

// Implementação básica
<BackgroundImageWithFallback imageUrl={...} />
```

---

### ImageWithFallback

> **Componente de imagem que exibe fallback automaticamente quando a imagem falha ao carregar, com loading spinner e texto customizável.**

**📁 Localização**: `src/components/common/ImageWithFallback.stories.tsx`

**🔌 Dependências**: Chakra UI, Theme Context

**🎭 Variações Disponíveis**:
- **Imagem Válida**: ValidImage
- **Imagem Inválida (Fallback)**: InvalidImage
- **Sem URL (Fallback)**: NoSource
- **Texto Personalizado**: CustomFallbackText
- **Formato Quadrado**: Square
- **Formato Circular**: Circle
- **Imagem Grande**: Large
- **Imagem Pequena**: Small
- **Galeria de Exemplos**: Gallery
- **Tamanhos Diferentes**: DifferentSizes

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `src` | URL da imagem |

**💡 Exemplo de Uso**:

```tsx
import ImageWithFallback from './components/common/ImageWithFallback';

// Implementação básica
<ImageWithFallback src={...} />
```

---

### SegmentedBar

> **Barra segmentada para visualizar dados proporcionais, com suporte a duas variantes: default (progresso) e impact (fatores de impacto).**

**📁 Localização**: `src/components/common/SegmentedBar.stories.tsx`

**🔌 Dependências**: Chakra UI

**🎭 Variações Disponíveis**:
- **Composição da Produção**: Default
- **Barra de Progresso**: Progress
- **Fatores de Impacto**: ImpactFactors
- **Estilo Minimalista**: MinimalStyle
- **Barra Alta**: TallBar
- **Vendido**: TwoSegments
- **Plantio**: PartialProgress
- **Especial**: CoffeeQuality
- **Comparação de Variantes**: Comparison
- **Alturas Diferentes**: DifferentHeights

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `data` | Array de dados dos segmentos |

**💡 Exemplo de Uso**:

```tsx
import SegmentedBar from './components/common/SegmentedBar';

// Implementação básica
<SegmentedBar data={...} />
```

---

### StatusPill

> **Pills são indicadores visuais para status, prioridade e relevância. Possuem formato arredondado com fundos suaves e bordas sutis.**

**📁 Localização**: `src/components/common/StatusPill.stories.tsx`

**🎭 Variações Disponíveis**:
- **Default**: Default
- **AllVariants**: AllVariants
- **AllSizes**: AllSizes
- **AllStyles**: AllStyles
- **HelperFunctions**: HelperFunctions
- **CoffeeMarketExample**: CoffeeMarketExample

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `variant` | Variante do pill que define a cor e o significado |

**💡 Exemplo de Uso**:

```tsx
import StatusPill from './components/common/StatusPill';

// Implementação básica
<StatusPill variant={...} />
```

---

### StatusTag

> **Tags são para categorias, tipos e labels. Possuem formato levemente arredondado, fundo sólido e sem bordas para diferenciá-los dos pills.**

**📁 Localização**: `src/components/common/StatusTag.stories.tsx`

**🎭 Variações Disponíveis**:
- **Default**: Default
- **AllCategories**: AllCategories
- **AllSizes**: AllSizes
- **HelperFunction**: HelperFunction
- **CoffeeMarketExample**: CoffeeMarketExample

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `category` | Categoria da tag que define a cor temática |

**💡 Exemplo de Uso**:

```tsx
import StatusTag from './components/common/StatusTag';

// Implementação básica
<StatusTag category={...} />
```

---

## 🏡 Componentes Home

Componentes específicos da página inicial da plataforma.

### CTASection

> **Seção de call-to-action da página inicial, incentivando o usuário a começar o teste grátis ou falar com um especialista.**

**📁 Localização**: `src/components/home/CTASection.stories.tsx`

**🔌 Dependências**: Chakra UI

**🎭 Variações Disponíveis**:
- **CTA Padrão**: Default
- **Versão Mobile**: Mobile
- **Versão Tablet**: Tablet

**💡 Exemplo de Uso**:

```tsx
import CTASection from './components/home/CTASection';

// Implementação básica
<CTASection  />
```

---

### FeaturesSection

> **Seção de recursos da página inicial, destacando as principais funcionalidades da plataforma.**

**📁 Localização**: `src/components/home/FeaturesSection.stories.tsx`

**🔌 Dependências**: Chakra UI

**🎭 Variações Disponíveis**:
- **Seção de Recursos Completa**: Default
- **Dois Recursos**: TwoFeatures
- **Um Recurso**: SingleFeature
- **Versão Mobile**: Mobile
- **Versão Tablet**: Tablet

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `features` | Array de recursos/funcionalidades a serem exibidos |

**💡 Exemplo de Uso**:

```tsx
import FeaturesSection from './components/home/FeaturesSection';

// Implementação básica
<FeaturesSection features={...} />
```

---

### HeroSection

> **Seção hero da página inicial com imagens rotativas, formulário de busca e chamadas para ação.**

**📁 Localização**: `src/components/home/HeroSection.stories.tsx`

**🔌 Dependências**: Chakra UI, Theme Context

**🎭 Variações Disponíveis**:
- **Default**: Default
- **WithSearchQuery**: WithSearchQuery
- **MobileView**: MobileView

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `searchQuery` | Valor atual do campo de busca |

**📱 Viewports Testados**: mobile1

**💡 Exemplo de Uso**:

```tsx
import HeroSection from './components/home/HeroSection';

// Implementação básica
<HeroSection searchQuery={...} />
```

---

### NewsSection

> **Seção de notícias da página inicial, exibindo as últimas novidades do setor cafeeiro com filtros por categoria.**

**📁 Localização**: `src/components/home/NewsSection.stories.tsx`

**🔌 Dependências**: Chakra UI

**🎭 Variações Disponíveis**:
- **Seção de Notícias Completa**: Default
- **Poucas Notícias**: FewItems
- **Versão Mobile**: Mobile
- **Versão Tablet**: Tablet
- **Sem Notícias**: Empty

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `newsItems` | Array de notícias a serem exibidas |

**💡 Exemplo de Uso**:

```tsx
import NewsSection from './components/home/NewsSection';

// Implementação básica
<NewsSection newsItems={...} />
```

---

### StatsBar

> **Barra de estatísticas com métricas principais do mercado de café, incluindo preços, tendências e dados climáticos.**

**📁 Localização**: `src/components/home/StatsBar.stories.tsx`

**🔌 Dependências**: Chakra UI

**🎭 Variações Disponíveis**:
- **Default**: Default
- **PositiveTrends**: PositiveTrends
- **NegativeTrends**: NegativeTrends
- **TwoColumns**: TwoColumns
- **MobileView**: MobileView

**📱 Viewports Testados**: mobile1

**💡 Exemplo de Uso**:

```tsx
import StatsBar from './components/home/StatsBar';

// Implementação básica
<StatsBar  />
```

---

## 🎯 Ícones

Biblioteca de ícones customizados para clima e funcionalidades específicas.

### CustomIcons

> **Coleção de ícones customizados para uso específico no sistema Global Coffee, incluindo ícones relacionados ao mercado, clima e café.**

**📁 Localização**: `src/components/icons/CustomIcons.stories.tsx`

**🎭 Variações Disponíveis**:
- **AllCustomIcons**: AllCustomIcons
- **IconSizes**: IconSizes
- **IconColors**: IconColors
- **CoffeeMarketApplication**: CoffeeMarketApplication

**💡 Exemplo de Uso**:

```tsx
import CustomIcons from './components/icons/CustomIcons';

// Implementação básica
<CustomIcons  />
```

---

### WeatherIcons

> **Coleção de ícones relacionados ao clima para uso no sistema de monitoramento meteorológico do Global Coffee.**

**📁 Localização**: `src/components/icons/WeatherIcons.stories.tsx`

**🎭 Variações Disponíveis**:
- **AllWeatherIcons**: AllWeatherIcons
- **WeatherIconSizes**: WeatherIconSizes
- **WeatherIconColors**: WeatherIconColors
- **WeatherIconHelper**: WeatherIconHelper
- **CoffeeClimateApplication**: CoffeeClimateApplication

**💡 Exemplo de Uso**:

```tsx
import WeatherIcons from './components/icons/WeatherIcons';

// Implementação básica
<WeatherIcons  />
```

---

## 🧭 Layout e Navegação

Componentes estruturais para layout e navegação da aplicação.

### Layout

> **Layout principal da aplicação com header fixo, navegação, menu do usuário e footer.**

**📁 Localização**: `src/components/Layout.stories.tsx`

**🔌 Dependências**: Chakra UI, React Router, Theme Context

**🎭 Variações Disponíveis**:
- **Layout Padrão**: Default
- **Conteúdo Longo (Teste de Scroll)**: LongContentScroll
- **Conteúdo Mínimo**: MinimalContentLayout
- **Layout Vazio**: EmptyLayout
- **Versão Mobile**: Mobile
- **Versão Tablet**: Tablet
- **Exemplo Dashboard**: DashboardExample

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `children` | Conteúdo principal da página |

**💡 Exemplo de Uso**:

```tsx
import Layout from './components/Layout';

// Implementação básica
<Layout children={...} />
```

---

### PageHeader

> **Cabeçalho de página com breadcrumbs automáticos, título, subtítulo e ações opcionais.**

**📁 Localização**: `src/components/PageHeader.stories.tsx`

**🔌 Dependências**: Chakra UI, React Router, Theme Context

**🎭 Variações Disponíveis**:
- **Cabeçalho Básico**: Basic
- **Com Ícone**: WithIcon
- **Com Ações**: WithActions
- **Com Filtros**: WithFilters
- **Completo**: Complete
- **Breadcrumbs Customizados**: CustomBreadcrumbs
- **Título Longo**: LongTitle
- **Versão Mobile**: Mobile
- **Sem Subtítulo**: NoSubtitle

**⚙️ Propriedades Configuráveis**:

| Propriedade | Descrição |
|-------------|-----------|
| `title` | Título principal da página |

**💡 Exemplo de Uso**:

```tsx
import PageHeader from './components/PageHeader';

// Implementação básica
<PageHeader title={...} />
```

---

## 📄 Páginas

Páginas completas da aplicação com funcionalidades específicas.

### Dashboard

> **Dashboard principal para usuários logados, com métricas detalhadas, gráficos e ferramentas de análise do mercado de café.**

**📁 Localização**: `src/pages/Dashboard.stories.tsx`

**🔌 Dependências**: Chakra UI, React Router, Theme Context

**🎭 Variações Disponíveis**:
- **Default**: Default
- **MobileView**: MobileView

**📱 Viewports Testados**: mobile1

**💡 Exemplo de Uso**:

```tsx
import Dashboard from './pages/Dashboard';

// Implementação básica
<Dashboard  />
```

---

### Features

> **Página de funcionalidades do sistema Global Coffee, apresentando todas as características e benefícios da plataforma.**

**📁 Localização**: `src/pages/Features.stories.tsx`

**🔌 Dependências**: Chakra UI, React Router, Theme Context

**🎭 Variações Disponíveis**:
- **Default**: Default
- **MobileView**: MobileView

**📱 Viewports Testados**: mobile1

**💡 Exemplo de Uso**:

```tsx
import Features from './pages/Features';

// Implementação básica
<Features  />
```

---

### Home

> **Página inicial do sistema Global Coffee com dashboard, estatísticas, notícias e seção hero.**

**📁 Localização**: `src/pages/Home.stories.tsx`

**🔌 Dependências**: Chakra UI, React Router, Theme Context

**🎭 Variações Disponíveis**:
- **Default**: Default
- **MobileView**: MobileView
- **TabletView**: TabletView

**📱 Viewports Testados**: mobile1, tablet

**💡 Exemplo de Uso**:

```tsx
import Home from './pages/Home';

// Implementação básica
<Home  />
```

---

### KPIsProdutor

> **Dashboard especializado para produtores de café com KPIs específicos, análise de preços, cenários de mercado e recomendações de canais de venda.**

**📁 Localização**: `src/pages/KPIsProdutor.stories.tsx`

**🔌 Dependências**: Chakra UI, React Router, Theme Context

**🎭 Variações Disponíveis**:
- **Default**: Default
- **MobileView**: MobileView
- **TabletView**: TabletView

**📱 Viewports Testados**: mobile1, tablet

**💡 Exemplo de Uso**:

```tsx
import KPIsProdutor from './pages/KPIsProdutor';

// Implementação básica
<KPIsProdutor  />
```

---

### Login

> **Página de login do sistema Global Coffee com autenticação de usuários e opções de acesso.**

**📁 Localização**: `src/pages/Login.stories.tsx`

**🔌 Dependências**: Chakra UI, React Router, Theme Context

**🎭 Variações Disponíveis**:
- **Default**: Default
- **MobileView**: MobileView

**📱 Viewports Testados**: mobile1

**💡 Exemplo de Uso**:

```tsx
import Login from './pages/Login';

// Implementação básica
<Login  />
```

---

### Negocios2

> **Página de negócios avançada com KPIs detalhados, simulações de preços e análises de mercado para produtores.**

**📁 Localização**: `src/pages/Negocios2.stories.tsx`

**🔌 Dependências**: Chakra UI, React Router, Theme Context

**🎭 Variações Disponíveis**:
- **Página de Negócios**: Default
- **Versão Mobile**: Mobile
- **Versão Tablet**: Tablet

**💡 Exemplo de Uso**:

```tsx
import Negocios2 from './pages/Negocios2';

// Implementação básica
<Negocios2  />
```

---

### Pricing

> **Página de preços e planos da plataforma, com opções para diferentes tipos de produtores.**

**📁 Localização**: `src/pages/Pricing.stories.tsx`

**🔌 Dependências**: Chakra UI, React Router, Theme Context

**🎭 Variações Disponíveis**:
- **Página de Preços**: Default
- **Versão Mobile**: Mobile
- **Versão Tablet**: Tablet

**💡 Exemplo de Uso**:

```tsx
import Pricing from './pages/Pricing';

// Implementação básica
<Pricing  />
```

---

### Settings

> **Página de configurações do sistema com abas para perfil, APIs, notificações, preferências e dados do produtor.**

**📁 Localização**: `src/pages/Settings.stories.tsx`

**🔌 Dependências**: Chakra UI, React Router, Theme Context

**🎭 Variações Disponíveis**:
- **Página de Configurações**: Default
- **Aba Perfil**: ProfileTab
- **Aba APIs**: APIsTab
- **Aba Notificações**: NotificationsTab
- **Aba Preferências**: PreferencesTab
- **Aba Dados do Produtor**: ProducerDataTab
- **Versão Mobile**: Mobile
- **Versão Tablet**: Tablet

**💡 Exemplo de Uso**:

```tsx
import Settings from './pages/Settings';

// Implementação básica
<Settings  />
```

---


---

## 📋 Apêndices

### A. Guia de Instalação

```bash
# Clone o repositório
git clone [repository-url]

# Instale as dependências
npm install

# Execute o Storybook
npm run storybook

# Execute a aplicação
npm run dev
```

### B. Estrutura do Projeto

```
src/
├── components/
│   ├── ui/           # Componentes de interface
│   ├── common/       # Componentes reutilizáveis
│   ├── home/         # Componentes da home
│   └── icons/        # Ícones customizados
├── pages/            # Páginas da aplicação
├── styles/           # Estilos e temas
├── contexts/         # Contextos React
└── stories/          # Stories do Storybook
```

### C. Tecnologias Utilizadas

| Tecnologia | Versão | Propósito |
|------------|--------|-----------|
| React | 18.x | Framework principal |
| TypeScript | 5.x | Tipagem estática |
| Chakra UI | 2.x | Sistema de componentes |
| Storybook | 9.x | Documentação |
| Vite | 5.x | Build tool |
| React Router | 7.x | Roteamento |

---

<div style="text-align: center; color: #8B4513; font-weight: bold; margin-top: 40px;">
☕ Desenvolvido para a comunidade cafeeira brasileira
</div>
