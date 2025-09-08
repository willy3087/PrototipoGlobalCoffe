import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider } from '@chakra-ui/react';
import NewsSection from './NewsSection';
import theme from '../../styles/theme';

const meta: Meta<typeof NewsSection> = {
  title: 'Components/Home/NewsSection',
  component: NewsSection,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Seção de notícias da página inicial, exibindo as últimas novidades do setor cafeeiro com filtros por categoria.'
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
    newsItems: {
      description: 'Array de notícias a serem exibidas',
      control: { type: 'object' }
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockNewsItems = [
  {
    id: '1',
    category: 'Mercado',
    title: 'Preços do Café Árabe Sobem 15% no Mercado Internacional',
    description: 'O aumento da demanda global e questões climáticas no Brasil contribuem para a alta dos preços do café árabe nas bolsas internacionais.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400',
    date: '15 Nov',
    relevance: 'alta',
    author: 'Maria Santos',
    readTime: '3 min'
  },
  {
    id: '2',
    category: 'Clima',
    title: 'Previsão de Chuvas Favorece Próxima Safra',
    description: 'Meteorologistas preveem condições climáticas favoráveis para o desenvolvimento dos cafezais na região sudeste.',
    image: 'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=400',
    date: '14 Nov',
    relevance: 'média',
    author: 'João Silva',
    readTime: '5 min'
  },
  {
    id: '3',
    category: 'Tecnologia',
    title: 'IA Revoluciona Análise de Qualidade do Café',
    description: 'Nova tecnologia de inteligência artificial promete identificar defeitos no café com 95% de precisão.',
    image: 'https://images.unsplash.com/photo-1559056199-641a0a45b0d3?w=400',
    date: '13 Nov',
    relevance: 'alta',
    author: 'Ana Costa',
    readTime: '4 min'
  },
  {
    id: '4',
    category: 'Sustentabilidade',
    title: 'Cooperativas Investem em Práticas Sustentáveis',
    description: 'Iniciativas de sustentabilidade ganham força entre produtores brasileiros, visando certificações internacionais.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
    date: '12 Nov',
    relevance: 'média',
    author: 'Carlos Lima',
    readTime: '6 min'
  },
  {
    id: '5',
    category: 'Exportação',
    title: 'Brasil Bate Recorde de Exportação de Café Especial',
    description: 'Setor de cafés especiais cresce 23% em exportações, consolidando o Brasil como líder mundial.',
    image: 'https://images.unsplash.com/photo-1442512595711-298098ba34e4?w=400',
    date: '11 Nov',
    relevance: 'alta',
    author: 'Roberto Mendes',
    readTime: '4 min'
  },
  {
    id: '6',
    category: 'Mercado',
    title: 'Dólar Forte Beneficia Exportadores de Café',
    description: 'Valorização do dólar frente ao real aumenta competitividade do café brasileiro no mercado internacional.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
    date: '10 Nov',
    relevance: 'média',
    author: 'Luiza Ferreira',
    readTime: '3 min'
  }
];

export const Default: Story = {
  name: 'Seção de Notícias Completa',
  args: {
    newsItems: mockNewsItems
  }
};

export const FewItems: Story = {
  name: 'Poucas Notícias',
  args: {
    newsItems: mockNewsItems.slice(0, 3)
  }
};

export const Mobile: Story = {
  name: 'Versão Mobile',
  args: {
    newsItems: mockNewsItems
  }
};

export const Tablet: Story = {
  name: 'Versão Tablet',
  args: {
    newsItems: mockNewsItems
  }
};

export const Empty: Story = {
  name: 'Sem Notícias',
  args: {
    newsItems: []
  }
};