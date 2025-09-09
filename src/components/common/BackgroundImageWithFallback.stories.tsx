import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider, Box, Text, VStack, Button, Heading } from '@chakra-ui/react';
import BackgroundImageWithFallback from './BackgroundImageWithFallback';
import theme from '../../styles/theme';
import { ThemeProvider } from '../../contexts/ThemeContext';
import React from 'react';

// Importa a interface diretamente do componente
import { BackgroundImageWithFallbackProps } from './BackgroundImageWithFallback';

const meta: Meta<typeof BackgroundImageWithFallback> = {
  title: 'Components/Common/BackgroundImageWithFallback',
  component: BackgroundImageWithFallback,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Componente que aplica imagem de fundo com fallback automático para cor sólida quando a imagem falha, com suporte a overlay gradiente.'
      }
    }
  },
  decorators: [
    (Story: React.ComponentType) => (
      <ChakraProvider theme={theme}>
        <ThemeProvider>
          <Story />
        </ThemeProvider>
      </ChakraProvider>
    )
  ],
  tags: ['autodocs'],
  argTypes: {
    imageUrl: {
      description: 'URL da imagem de fundo',
      control: { type: 'text' }
    },
    fallbackColor: {
      description: 'Cor de fallback quando a imagem falha',
      control: { type: 'color' }
    },
    overlayGradient: {
      description: 'Gradiente de overlay sobre a imagem',
      control: { type: 'text' }
    },
    w: {
      description: 'Largura do componente',
      control: { type: 'text' }
    },
    h: {
      description: 'Altura do componente',
      control: { type: 'text' }
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const SampleContent = () => (
  <VStack spacing={4} p={8} color="white" textAlign="center" justify="center" h="100%">
    <Heading size="xl">Título da Seção</Heading>
    <Text fontSize="lg" maxW="500px">
      Este é um exemplo de conteúdo sobre a imagem de fundo. 
      Pode incluir texto, botões e outros elementos.
    </Text>
    <Button colorScheme="whiteAlpha" variant="outline" size="lg">
      Ação Principal
    </Button>
  </VStack>
);

export const ValidImage: Story = {
  name: 'Imagem Válida',
  args: {
    imageUrl: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=600&fit=crop',
    w: '100%',
    h: '400px'
  },
  render: (args: BackgroundImageWithFallbackProps) => (
    <BackgroundImageWithFallback {...args}>
      <SampleContent />
    </BackgroundImageWithFallback>
  )
};

export const InvalidImage: Story = {
  name: 'Imagem Inválida (Fallback)',
  args: {
    imageUrl: 'https://invalid-url-that-will-fail.jpg',
    fallbackColor: '#8B4513',
    w: '100%',
    h: '400px'
  },
  render: (args: BackgroundImageWithFallbackProps) => (
    <BackgroundImageWithFallback {...args}>
      <SampleContent />
    </BackgroundImageWithFallback>
  )
};

export const NoImage: Story = {
  name: 'Sem Imagem (Fallback)',
  args: {
    imageUrl: '',
    fallbackColor: '#2D5016',
    w: '100%',
    h: '400px'
  },
  render: (args: BackgroundImageWithFallbackProps) => (
    <BackgroundImageWithFallback {...args}>
      <SampleContent />
    </BackgroundImageWithFallback>
  )
};

export const WithOverlay: Story = {
  name: 'Com Overlay Gradiente',
  args: {
    imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0a45b0d3?w=800&h=600&fit=crop',
    overlayGradient: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.3))',
    w: '100%',
    h: '400px'
  },
  render: (args: BackgroundImageWithFallbackProps) => (
    <BackgroundImageWithFallback {...args}>
      <SampleContent />
    </BackgroundImageWithFallback>
  )
};

export const DarkOverlay: Story = {
  name: 'Overlay Escuro',
  args: {
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop',
    overlayGradient: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.4))',
    w: '100%',
    h: '500px'
  },
  render: (args: BackgroundImageWithFallbackProps) => (
    <BackgroundImageWithFallback {...args}>
      <VStack spacing={6} p={12} color="white" textAlign="center" justify="center" h="100%">
        <Heading size="2xl">Destaque Principal</Heading>
        <Text fontSize="xl" maxW="600px">
          Com overlay escuro, o texto fica mais legível sobre a imagem de fundo.
          Perfeito para seções hero e call-to-actions.
        </Text>
        <Button colorScheme="orange" size="lg" px={8}>
          Começar Agora
        </Button>
      </VStack>
    </BackgroundImageWithFallback>
  )
};

export const ColorfulGradient: Story = {
  name: 'Gradiente Colorido',
  args: {
    imageUrl: 'https://images.unsplash.com/photo-1442512595711-298098ba34e4?w=800&h=600&fit=crop',
    overlayGradient: 'linear-gradient(45deg, rgba(139,69,19,0.8), rgba(160,82,45,0.6))',
    w: '100%',
    h: '400px'
  },
  render: (args: BackgroundImageWithFallbackProps) => (
    <BackgroundImageWithFallback {...args}>
      <SampleContent />
    </BackgroundImageWithFallback>
  )
};

export const SmallBox: Story = {
  name: 'Caixa Pequena',
  args: {
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=200&fit=crop',
    w: '300px',
    h: '200px',
    borderRadius: '16px',
    overflow: 'hidden'
  },
  render: (args: BackgroundImageWithFallbackProps) => (
    <BackgroundImageWithFallback {...args}>
      <Box p={4} color="white" textAlign="center" h="100%" display="flex" alignItems="center" justifyContent="center">
        <VStack spacing={2}>
          <Text fontWeight="bold">Café Premium</Text>
          <Text fontSize="sm">Grãos selecionados</Text>
        </VStack>
      </Box>
    </BackgroundImageWithFallback>
  )
};

export const CustomFallback: Story = {
  name: 'Fallback Personalizado',
  args: {
    imageUrl: 'invalid-url',
    fallbackColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    w: '100%',
    h: '300px'
  },
  render: (args: BackgroundImageWithFallbackProps) => (
    <BackgroundImageWithFallback {...args}>
      <Box p={8} color="white" textAlign="center" h="100%" display="flex" alignItems="center" justifyContent="center">
        <VStack spacing={4}>
          <Heading size="lg">Gradiente como Fallback</Heading>
          <Text>Quando a imagem não carrega, um belo gradiente aparece no lugar</Text>
        </VStack>
      </Box>
    </BackgroundImageWithFallback>
  )
};

export const MultipleBoxes: Story = {
  name: 'Múltiplas Caixas',
  render: () => (
    <VStack spacing={4}>
      <Box display="flex" gap={4} flexWrap="wrap">
        <BackgroundImageWithFallback
          imageUrl="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=200&h=150&fit=crop"
          w="200px"
          h="150px"
          borderRadius="8px"
          overflow="hidden"
        >
          <Box p={3} color="white" bg="rgba(0,0,0,0.3)" h="100%" display="flex" alignItems="end">
            <Text fontWeight="bold" fontSize="sm">Plantação</Text>
          </Box>
        </BackgroundImageWithFallback>
        
        <BackgroundImageWithFallback
          imageUrl="invalid-url"
          fallbackColor="#8B4513"
          w="200px"
          h="150px"
          borderRadius="8px"
          overflow="hidden"
        >
          <Box p={3} color="white" h="100%" display="flex" alignItems="end">
            <Text fontWeight="bold" fontSize="sm">Colheita</Text>
          </Box>
        </BackgroundImageWithFallback>
        
        <BackgroundImageWithFallback
          imageUrl="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200&h=150&fit=crop"
          overlayGradient="linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.1))"
          w="200px"
          h="150px"
          borderRadius="8px"
          overflow="hidden"
        >
          <Box p={3} color="white" h="100%" display="flex" alignItems="end">
            <Text fontWeight="bold" fontSize="sm">Processamento</Text>
          </Box>
        </BackgroundImageWithFallback>
      </Box>
    </VStack>
  )
};