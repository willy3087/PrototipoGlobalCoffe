import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider, Box, Text, VStack, Card, CardBody } from '@chakra-ui/react';
import { BrowserRouter } from 'react-router-dom';
import Layout from './Layout';
import theme from '../styles/theme';
import { ThemeProvider } from '../contexts/ThemeContext';

const meta: Meta<typeof Layout> = {
  title: 'Components/Layout',
  component: Layout,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Layout principal da aplicação com header fixo, navegação, menu do usuário e footer.'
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
    children: {
      description: 'Conteúdo principal da página',
      control: { type: 'object' }
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const SampleContent = () => (
  <Box p={8} maxW="container.xl" mx="auto">
    <VStack spacing={6} align="start">
      <Box>
        <Text fontSize="2xl" fontWeight="bold" mb={4}>Dashboard Principal</Text>
        <Text color="gray.600" mb={6}>
          Este é um exemplo de conteúdo dentro do layout. O header fica fixo no topo,
          o conteúdo principal ocupa todo o espaço disponível, e o footer fica na parte inferior.
        </Text>
      </Box>
      
      <Box display="grid" gridTemplateColumns="repeat(auto-fit, minmax(300px, 1fr))" gap={6} w="100%">
        <Card>
          <CardBody>
            <Text fontWeight="bold" mb={2}>Card 1</Text>
            <Text color="gray.600">
              Exemplo de card dentro do layout principal.
            </Text>
          </CardBody>
        </Card>
        
        <Card>
          <CardBody>
            <Text fontWeight="bold" mb={2}>Card 2</Text>
            <Text color="gray.600">
              Outro exemplo de conteúdo estruturado.
            </Text>
          </CardBody>
        </Card>
        
        <Card>
          <CardBody>
            <Text fontWeight="bold" mb={2}>Card 3</Text>
            <Text color="gray.600">
              Mais um exemplo para demonstrar a flexibilidade do layout.
            </Text>
          </CardBody>
        </Card>
      </Box>
      
      <Box bg="blue.50" p={6} borderRadius="lg" w="100%">
        <Text fontWeight="bold" mb={2} color="blue.700">Seção Destacada</Text>
        <Text color="blue.600">
          Esta seção mostra como o conteúdo se adapta dentro do layout principal.
          O header permanece fixo durante o scroll, proporcionando uma navegação consistente.
        </Text>
      </Box>
      
      <Box>
        <Text fontSize="lg" fontWeight="semibold" mb={4}>Funcionalidades do Layout</Text>
        <VStack align="start" spacing={2}>
          <Text>• Header fixo com navegação principal</Text>
          <Text>• Menu de usuário com avatar e opções</Text>
          <Text>• Seletor de tema integrado</Text>
          <Text>• Links de navegação com estado ativo</Text>
          <Text>• Footer consistente</Text>
          <Text>• Responsivo para diferentes tamanhos de tela</Text>
        </VStack>
      </Box>
    </VStack>
  </Box>
);

const LongContent = () => (
  <Box p={8} maxW="container.xl" mx="auto">
    <VStack spacing={8} align="start">
      <Text fontSize="2xl" fontWeight="bold">Conteúdo Longo para Teste de Scroll</Text>
      
      {Array.from({ length: 10 }, (_, i) => (
        <Box key={i} bg="gray.50" p={6} borderRadius="lg" w="100%">
          <Text fontWeight="bold" mb={3}>Seção {i + 1}</Text>
          <Text color="gray.600" mb={4}>
            Esta é a seção número {i + 1} do conteúdo longo. 
            Use este exemplo para testar como o header fixo se comporta durante o scroll.
          </Text>
          <Text color="gray.500" fontSize="sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </Text>
        </Box>
      ))}
    </VStack>
  </Box>
);

const MinimalContent = () => (
  <Box p={8} textAlign="center">
    <Text fontSize="xl" fontWeight="bold" color="gray.700">
      Conteúdo Mínimo
    </Text>
    <Text color="gray.500" mt={2}>
      Exemplo com pouco conteúdo para testar o comportamento do footer.
    </Text>
  </Box>
);

export const Default: Story = {
  name: 'Layout Padrão',
  args: {
    children: <SampleContent />
  }
};

export const LongContentScroll: Story = {
  name: 'Conteúdo Longo (Teste de Scroll)',
  args: {
    children: <LongContent />
  }
};

export const MinimalContentLayout: Story = {
  name: 'Conteúdo Mínimo',
  args: {
    children: <MinimalContent />
  }
};

export const EmptyLayout: Story = {
  name: 'Layout Vazio',
  args: {
    children: <Box p={8}><Text color="gray.500">Sem conteúdo</Text></Box>
  }
};

export const Mobile: Story = {
  name: 'Versão Mobile',
  args: {
    children: <SampleContent />
  }
};

export const Tablet: Story = {
  name: 'Versão Tablet',
  args: {
    children: <SampleContent />
  }
};

export const DashboardExample: Story = {
  name: 'Exemplo Dashboard',
  args: {
    children: (
      <Box p={8} maxW="container.xl" mx="auto">
        <VStack spacing={6} align="start">
          <Box>
            <Text fontSize="2xl" fontWeight="bold" mb={2}>Dashboard do Produtor</Text>
            <Text color="gray.600">Visão geral da sua produção de café</Text>
          </Box>
          
          <Box display="grid" gridTemplateColumns="repeat(auto-fit, minmax(250px, 1fr))" gap={4} w="100%">
            <Card>
              <CardBody textAlign="center">
                <Text fontSize="3xl" fontWeight="bold" color="green.500">85%</Text>
                <Text color="gray.600">Safra Concluída</Text>
              </CardBody>
            </Card>
            
            <Card>
              <CardBody textAlign="center">
                <Text fontSize="3xl" fontWeight="bold" color="blue.500">R$ 45,30</Text>
                <Text color="gray.600">Preço por Saca</Text>
              </CardBody>
            </Card>
            
            <Card>
              <CardBody textAlign="center">
                <Text fontSize="3xl" fontWeight="bold" color="purple.500">1.250</Text>
                <Text color="gray.600">Sacas Produzidas</Text>
              </CardBody>
            </Card>
            
            <Card>
              <CardBody textAlign="center">
                <Text fontSize="3xl" fontWeight="bold" color="orange.500">25°C</Text>
                <Text color="gray.600">Temperatura Atual</Text>
              </CardBody>
            </Card>
          </Box>
        </VStack>
      </Box>
    )
  }
};