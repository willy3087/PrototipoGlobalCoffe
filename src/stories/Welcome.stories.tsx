import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider, Box, Heading, Text, VStack, Badge, SimpleGrid, Card, CardBody, List, ListItem } from '@chakra-ui/react';
import theme from '../styles/theme';

const Welcome = () => (
  <ChakraProvider theme={theme}>
    <Box p={8} maxW="1200px" mx="auto">
      <VStack spacing={8} align="start">
        <Box textAlign="center" w="100%">
          <Badge colorScheme="orange" fontSize="lg" px={4} py={2} mb={4}>
            GlobalCoffee Design System
          </Badge>
          <Heading size="2xl" mb={4} color="coffee.700">
            Bem-vindo ao Storybook
          </Heading>
          <Text fontSize="xl" color="gray.600" maxW="800px" mx="auto">
            Sistema completo de componentes para a plataforma de produtores de café.
            Desenvolvido com foco na experiência rural e simplicidade de uso.
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} w="100%">
          <Card>
            <CardBody>
              <VStack align="start" spacing={4}>
                <Heading size="md">Componentes</Heading>
                <Text fontSize="sm" color="gray.600">
                  Explore nossa biblioteca de componentes reutilizáveis criados especificamente 
                  para o universo do café.
                </Text>
              </VStack>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <VStack align="start" spacing={4}>
                <Heading size="md">Páginas</Heading>
                <Text fontSize="sm" color="gray.600">
                  Visualize telas completas otimizadas para diferentes dispositivos, 
                  do campo ao escritório.
                </Text>
              </VStack>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <VStack align="start" spacing={4}>
                <Heading size="md">Padrões</Heading>
                <Text fontSize="sm" color="gray.600">
                  Diretrizes de design e padrões de desenvolvimento para manter 
                  consistência visual.
                </Text>
              </VStack>
            </CardBody>
          </Card>
        </SimpleGrid>

        <Box w="100%">
          <Heading size="lg" mb={4}>Recursos</Heading>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            <List spacing={3}>
              <ListItem>
                • Componentes responsivos
              </ListItem>
              <ListItem>
                • Temas personalizáveis
              </ListItem>
              <ListItem>
                • Acessibilidade integrada
              </ListItem>
            </List>
            <List spacing={3}>
              <ListItem>
                • Documentação automática
              </ListItem>
              <ListItem>
                • Controles interativos
              </ListItem>
              <ListItem>
                • Múltiplas resoluções
              </ListItem>
            </List>
          </SimpleGrid>
        </Box>

        <Box w="100%" bg="coffee.50" p={6} borderRadius="lg">
          <Heading size="md" mb={3} color="coffee.700">Responsividade</Heading>
          <Text color="coffee.600">
            Todos os componentes são testados em diferentes viewports: Mobile (375px), 
            Tablet (768px), Desktop (1280px) e Desktop Large (1920px).
          </Text>
        </Box>

        <Box w="100%" textAlign="center" pt={4}>
          <Text fontSize="sm" color="gray.500">
            Desenvolvido para a comunidade cafeeira brasileira
          </Text>
        </Box>
      </VStack>
    </Box>
  </ChakraProvider>
);

const meta: Meta<typeof Welcome> = {
  title: 'GlobalCoffee/Bem-vindo',
  component: Welcome,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Página de boas-vindas do Storybook da GlobalCoffee'
      }
    }
  },
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Página de Boas-vindas'
};