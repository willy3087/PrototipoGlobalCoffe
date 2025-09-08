import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider, Button, HStack, Select } from '@chakra-ui/react';
import { BrowserRouter } from 'react-router-dom';
import PageHeader from './PageHeader';
import theme from '../styles/theme';
import { ThemeProvider } from '../contexts/ThemeContext';
import { BarChart, Settings, Home, Users } from 'react-feather';

const meta: Meta<typeof PageHeader> = {
  title: 'Components/PageHeader',
  component: PageHeader,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Cabeçalho de página com breadcrumbs automáticos, título, subtítulo e ações opcionais.'
      }
    }
  },
  decorators: [
    (Story: StoryFn) => (
      <BrowserRouter>
        <ChakraProvider theme={theme}>
          <ThemeProvider>
            <Story />
          </ThemeProvider>
        </ChakraProvider>
      </BrowserRouter>
    )
  ],
  tags: ['autodocs'],
  argTypes: {
    title: {
      description: 'Título principal da página',
      control: { type: 'text' }
    },
    subtitle: {
      description: 'Subtítulo ou descrição da página',
      control: { type: 'text' }
    },
    icon: {
      description: 'Ícone a ser exibido ao lado do título',
      control: { type: 'object' }
    },
    breadcrumbs: {
      description: 'Array customizado de breadcrumbs',
      control: { type: 'object' }
    },
    actions: {
      description: 'Componente de ações no canto direito',
      control: { type: 'object' }
    },
    filters: {
      description: 'Componente de filtros abaixo do título',
      control: { type: 'object' }
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleActions = (
  <HStack spacing={2}>
    <Button size="sm" variant="outline" leftIcon={<Settings size={16} />}>
      Configurar
    </Button>
    <Button size="sm" colorScheme="blue">
      Exportar Dados
    </Button>
  </HStack>
);

const sampleFilters = (
  <HStack spacing={3}>
    <Select size="sm" placeholder="Período" maxW="120px">
      <option value="7d">7 dias</option>
      <option value="30d">30 dias</option>
      <option value="90d">90 dias</option>
    </Select>
    <Select size="sm" placeholder="Região" maxW="150px">
      <option value="sudeste">Sudeste</option>
      <option value="sul">Sul</option>
      <option value="nordeste">Nordeste</option>
    </Select>
  </HStack>
);

export const Basic: Story = {
  name: 'Cabeçalho Básico',
  args: {
    title: 'Dashboard',
    subtitle: 'Visão geral da sua produção'
  }
};

export const WithIcon: Story = {
  name: 'Com Ícone',
  args: {
    title: 'Análise de Mercado',
    subtitle: 'Dados atualizados sobre preços e tendências',
    icon: BarChart
  }
};

export const WithActions: Story = {
  name: 'Com Ações',
  args: {
    title: 'Configurações',
    subtitle: 'Gerencie suas preferências e dados',
    icon: Settings,
    actions: sampleActions
  }
};

export const WithFilters: Story = {
  name: 'Com Filtros',
  args: {
    title: 'Relatórios',
    subtitle: 'Análises detalhadas da sua propriedade',
    icon: BarChart,
    filters: sampleFilters
  }
};

export const Complete: Story = {
  name: 'Completo',
  args: {
    title: 'Dashboard Produtor',
    subtitle: 'Monitoramento completo da sua produção e vendas',
    icon: Home,
    actions: sampleActions,
    filters: sampleFilters
  }
};

export const CustomBreadcrumbs: Story = {
  name: 'Breadcrumbs Customizados',
  args: {
    title: 'Perfil do Produtor',
    subtitle: 'Informações detalhadas do José Silva',
    icon: Users,
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Produtores', href: '/produtores' },
      { label: 'José Silva' }
    ],
    actions: sampleActions
  }
};

export const LongTitle: Story = {
  name: 'Título Longo',
  args: {
    title: 'Análise Avançada de Mercado e Previsão de Preços do Café Árabe',
    subtitle: 'Relatório completo com dados históricos, tendências atuais e projeções futuras baseadas em machine learning e análise de dados meteorológicos',
    icon: BarChart,
    actions: sampleActions,
    filters: sampleFilters
  }
};

export const Mobile: Story = {
  name: 'Versão Mobile',
  args: {
    title: 'Dashboard',
    subtitle: 'Visão geral da produção',
    icon: Home,
    actions: sampleActions,
    filters: sampleFilters
  }
};

export const NoSubtitle: Story = {
  name: 'Sem Subtítulo',
  args: {
    title: 'Configurações',
    icon: Settings,
    actions: sampleActions
  }
};