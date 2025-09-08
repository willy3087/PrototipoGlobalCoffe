import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider, Box, VStack } from '@chakra-ui/react';
import SegmentedBar, { SegmentData } from './SegmentedBar';
import theme from '../../styles/theme';

const meta: Meta<typeof SegmentedBar> = {
  title: 'Components/Common/SegmentedBar',
  component: SegmentedBar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Barra segmentada para visualizar dados proporcionais, com suporte a duas variantes: default (progresso) e impact (fatores de impacto).'
      }
    }
  },
  decorators: [
    (Story: StoryFn) => (
      <ChakraProvider theme={theme}>
        <Box p={6} w="500px">
          <Story />
        </Box>
      </ChakraProvider>
    )
  ],
  tags: ['autodocs'],
  argTypes: {
    data: {
      description: 'Array de dados dos segmentos',
      control: { type: 'object' }
    },
    height: {
      description: 'Altura da barra',
      control: { type: 'text' }
    },
    showDots: {
      description: 'Exibir indicadores ponto',
      control: { type: 'boolean' }
    },
    showLabels: {
      description: 'Exibir legendas dos segmentos',
      control: { type: 'boolean' }
    },
    showTracked: {
      description: 'Exibir fundo tracejado (variant impact)',
      control: { type: 'boolean' }
    },
    variant: {
      description: 'Variante do componente',
      control: { type: 'select', options: ['default', 'impact'] }
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockProductionData: SegmentData[] = [
  {
    name: 'Produção',
    value: 45,
    gradient: 'linear(to-r, green.400, green.600)',
    dotColor: 'green.500',
    completed: true
  },
  {
    name: 'Logística',
    value: 20,
    gradient: 'linear(to-r, blue.400, blue.600)',
    dotColor: 'blue.500',
    completed: true
  },
  {
    name: 'Beneficiamento',
    value: 15,
    gradient: 'linear(to-r, purple.400, purple.600)',
    dotColor: 'purple.500',
    completed: true
  },
  {
    name: 'Mercado',
    value: 12,
    gradient: 'linear(to-r, orange.400, orange.600)',
    dotColor: 'orange.500',
    completed: true
  },
  {
    name: 'Taxas',
    value: 8,
    gradient: 'linear(to-r, red.400, red.600)',
    dotColor: 'red.500',
    completed: true
  }
];

const mockProgressData: SegmentData[] = [
  {
    name: 'Concluído',
    value: 65,
    gradient: 'linear(to-r, green.400, green.600)',
    dotColor: 'green.500',
    completed: true
  },
  {
    name: 'Pendente',
    value: 35,
    gradient: 'linear(to-r, gray.300, gray.400)',
    dotColor: 'gray.400',
    completed: false
  }
];

const mockImpactFactors: SegmentData[] = [
  {
    name: 'Clima',
    value: 40,
    gradient: 'linear(to-r, blue.400, blue.600)',
    dotColor: 'blue.500',
    completed: true
  },
  {
    name: 'Pragas',
    value: 25,
    gradient: 'linear(to-r, red.400, red.600)',
    dotColor: 'red.500',
    completed: true
  },
  {
    name: 'Solo',
    value: 20,
    gradient: 'linear(to-r, yellow.400, yellow.600)',
    dotColor: 'yellow.600',
    completed: true
  },
  {
    name: 'Irrigação',
    value: 15,
    gradient: 'linear(to-r, cyan.400, cyan.600)',
    dotColor: 'cyan.500',
    completed: true
  }
];

export const Default: Story = {
  name: 'Composição da Produção',
  args: {
    data: mockProductionData,
    height: '60px',
    showDots: true,
    showLabels: true,
    variant: 'default'
  }
};

export const Progress: Story = {
  name: 'Barra de Progresso',
  args: {
    data: mockProgressData,
    height: '40px',
    showDots: false,
    showLabels: true,
    variant: 'default'
  }
};

export const ImpactFactors: Story = {
  name: 'Fatores de Impacto',
  args: {
    data: mockImpactFactors,
    height: '50px',
    showDots: true,
    showLabels: true,
    showTracked: true,
    variant: 'impact'
  }
};

export const MinimalStyle: Story = {
  name: 'Estilo Minimalista',
  args: {
    data: mockProductionData,
    height: '30px',
    showDots: false,
    showLabels: false,
    variant: 'default'
  }
};

export const TallBar: Story = {
  name: 'Barra Alta',
  args: {
    data: mockProductionData,
    height: '80px',
    showDots: true,
    showLabels: true,
    variant: 'default'
  }
};

export const TwoSegments: Story = {
  name: 'Dois Segmentos',
  args: {
    data: [
      {
        name: 'Vendido',
        value: 70,
        gradient: 'linear(to-r, green.400, green.600)',
        dotColor: 'green.500',
        completed: true
      },
      {
        name: 'Estoque',
        value: 30,
        gradient: 'linear(to-r, gray.400, gray.600)',
        dotColor: 'gray.500',
        completed: true
      }
    ],
    height: '50px',
    showDots: true,
    showLabels: true,
    variant: 'default'
  }
};

export const PartialProgress: Story = {
  name: 'Progresso Parcial',
  args: {
    data: [
      {
        name: 'Plantio',
        value: 30,
        gradient: 'linear(to-r, green.400, green.600)',
        dotColor: 'green.500',
        completed: true
      },
      {
        name: 'Crescimento',
        value: 25,
        gradient: 'linear(to-r, yellow.400, yellow.600)',
        dotColor: 'yellow.500',
        completed: true
      },
      {
        name: 'Colheita',
        value: 45,
        gradient: 'linear(to-r, gray.300, gray.400)',
        dotColor: 'gray.400',
        completed: false
      }
    ],
    height: '45px',
    showDots: true,
    showLabels: true,
    variant: 'default'
  }
};

export const CoffeeQuality: Story = {
  name: 'Qualidade do Café',
  args: {
    data: [
      {
        name: 'Especial',
        value: 25,
        gradient: 'linear(to-r, amber.500, yellow.500)',
        dotColor: 'amber.600',
        completed: true
      },
      {
        name: 'Premium',
        value: 35,
        gradient: 'linear(to-r, orange.400, orange.600)',
        dotColor: 'orange.500',
        completed: true
      },
      {
        name: 'Standard',
        value: 40,
        gradient: 'linear(to-r, coffee.400, coffee.600)',
        dotColor: 'coffee.500',
        completed: true
      }
    ],
    height: '55px',
    showDots: true,
    showLabels: true,
    variant: 'default'
  }
};

export const Comparison: Story = {
  name: 'Comparação de Variantes',
  render: () => (
    <VStack spacing={8} w="full">
      <Box w="full">
        <Box mb={2} fontSize="lg" fontWeight="bold">Variante Default</Box>
        <SegmentedBar
          data={mockImpactFactors}
          height="50px"
          showDots={true}
          showLabels={true}
          variant="default"
        />
      </Box>
      <Box w="full">
        <Box mb={2} fontSize="lg" fontWeight="bold">Variante Impact</Box>
        <SegmentedBar
          data={mockImpactFactors}
          height="50px"
          showDots={true}
          showLabels={true}
          showTracked={true}
          variant="impact"
        />
      </Box>
    </VStack>
  )
};

export const DifferentHeights: Story = {
  name: 'Alturas Diferentes',
  render: () => (
    <VStack spacing={6} w="full">
      <SegmentedBar
        data={mockProgressData}
        height="25px"
        showDots={false}
        showLabels={false}
        variant="default"
      />
      <SegmentedBar
        data={mockProgressData}
        height="40px"
        showDots={false}
        showLabels={false}
        variant="default"
      />
      <SegmentedBar
        data={mockProgressData}
        height="60px"
        showDots={true}
        showLabels={true}
        variant="default"
      />
    </VStack>
  )
};