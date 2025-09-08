import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider } from '@chakra-ui/react';
import FeaturesSection from './FeaturesSection';
import theme from '../../styles/theme';
import { TrendingUp, Cloud, BarChart, Users } from 'react-feather';

const meta: Meta<typeof FeaturesSection> = {
  title: 'Components/Home/FeaturesSection',
  component: FeaturesSection,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Seção de recursos da página inicial, destacando as principais funcionalidades da plataforma.'
      }
    }
  },
  decorators: [
    (Story: StoryFn) => (
      <ChakraProvider theme={theme}>
        <Story />
      </ChakraProvider>
    )
  ],
  tags: ['autodocs'],
  argTypes: {
    features: {
      description: 'Array de recursos/funcionalidades a serem exibidos',
      control: { type: 'object' }
    },
    navigate: {
      description: 'Função de navegação para redirecionar o usuário',
      action: 'navigate'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockFeatures = [
  {
    title: 'Análise de Mercado',
    description: 'Acompanhe preços, tendências e oportunidades de negócio em tempo real.',
    icon: TrendingUp,
    color: 'blue',
    stats: '+25% ROI médio'
  },
  {
    title: 'Monitoramento Climático',
    description: 'Alertas personalizados sobre condições climáticas que afetam sua produção.',
    icon: Cloud,
    color: 'green',
    stats: '95% precisão'
  },
  {
    title: 'Relatórios Inteligentes',
    description: 'Dashboards personalizados com insights acionáveis para sua propriedade.',
    icon: BarChart,
    color: 'purple',
    stats: '50+ métricas'
  },
  {
    title: 'Rede de Cooperativas',
    description: 'Conecte-se com outros produtores e cooperativas para maximizar vendas.',
    icon: Users,
    color: 'orange',
    stats: '10k+ produtores'
  }
];

export const Default: Story = {
  name: 'Seção de Recursos Completa',
  args: {
    features: mockFeatures,
    navigate: (path: string) => console.log(`Navigating to: ${path}`)
  }
};

export const TwoFeatures: Story = {
  name: 'Dois Recursos',
  args: {
    features: mockFeatures.slice(0, 2),
    navigate: (path: string) => console.log(`Navigating to: ${path}`)
  }
};

export const SingleFeature: Story = {
  name: 'Um Recurso',
  args: {
    features: [mockFeatures[0]],
    navigate: (path: string) => console.log(`Navigating to: ${path}`)
  }
};

export const Mobile: Story = {
  name: 'Versão Mobile',
  args: {
    features: mockFeatures,
    navigate: (path: string) => console.log(`Navigating to: ${path}`)
  }
};

export const Tablet: Story = {
  name: 'Versão Tablet',
  args: {
    features: mockFeatures,
    navigate: (path: string) => console.log(`Navigating to: ${path}`)
  }
};