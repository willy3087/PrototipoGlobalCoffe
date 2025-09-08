import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider, Box, VStack, HStack } from '@chakra-ui/react';
import ImageWithFallback from './ImageWithFallback';
import theme from '../../styles/theme';
import { ThemeProvider } from '../../contexts/ThemeContext';

const meta: Meta<typeof ImageWithFallback> = {
  title: 'Components/Common/ImageWithFallback',
  component: ImageWithFallback,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Componente de imagem que exibe fallback automaticamente quando a imagem falha ao carregar, com loading spinner e texto customizável.'
      }
    }
  },
  decorators: [
    (Story: StoryFn) => (
      <ChakraProvider theme={theme}>
        <ThemeProvider>
          <Box p={4}>
            <Story />
          </Box>
        </ThemeProvider>
      </ChakraProvider>
    )
  ],
  tags: ['autodocs'],
  argTypes: {
    src: {
      description: 'URL da imagem',
      control: { type: 'text' }
    },
    alt: {
      description: 'Texto alternativo para a imagem',
      control: { type: 'text' }
    },
    showEmptyText: {
      description: 'Exibir texto quando a imagem falhar',
      control: { type: 'boolean' }
    },
    emptyText: {
      description: 'Texto a ser exibido no fallback',
      control: { type: 'text' }
    },
    fallbackHeight: {
      description: 'Altura do fallback',
      control: { type: 'text' }
    },
    w: {
      description: 'Largura do componente',
      control: { type: 'text' }
    },
    h: {
      description: 'Altura do componente',
      control: { type: 'text' }
    },
    objectFit: {
      description: 'Como a imagem se ajusta ao container',
      control: { type: 'select', options: ['cover', 'contain', 'fill', 'none', 'scale-down'] }
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ValidImage: Story = {
  name: 'Imagem Válida',
  args: {
    src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=300&h=200&fit=crop',
    alt: 'Café sendo colhido',
    w: '300px',
    h: '200px',
    objectFit: 'cover'
  }
};

export const InvalidImage: Story = {
  name: 'Imagem Inválida (Fallback)',
  args: {
    src: 'https://invalid-url-that-will-fail.jpg',
    alt: 'Imagem que falhou',
    w: '300px',
    h: '200px',
    showEmptyText: true,
    emptyText: 'Imagem não disponível'
  }
};

export const NoSource: Story = {
  name: 'Sem URL (Fallback)',
  args: {
    src: '',
    alt: 'Sem imagem',
    w: '300px',
    h: '200px',
    showEmptyText: true,
    emptyText: 'Nenhuma imagem selecionada'
  }
};

export const CustomFallbackText: Story = {
  name: 'Texto Personalizado',
  args: {
    src: 'invalid-url',
    alt: 'Café especial',
    w: '250px',
    h: '180px',
    showEmptyText: true,
    emptyText: 'Foto do café especial indisponível no momento'
  }
};

export const Square: Story = {
  name: 'Formato Quadrado',
  args: {
    src: 'https://images.unsplash.com/photo-1559056199-641a0a45b0d3?w=200&h=200&fit=crop',
    alt: 'Café em grãos',
    w: '200px',
    h: '200px',
    objectFit: 'cover'
  }
};

export const Circle: Story = {
  name: 'Formato Circular',
  args: {
    src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=150&h=150&fit=crop',
    alt: 'Produtor de café',
    w: '150px',
    h: '150px',
    objectFit: 'cover',
    borderRadius: '50%'
  }
};

export const Large: Story = {
  name: 'Imagem Grande',
  args: {
    src: 'https://images.unsplash.com/photo-1442512595711-298098ba34e4?w=600&h=400&fit=crop',
    alt: 'Fazenda de café',
    w: '600px',
    h: '400px',
    objectFit: 'cover'
  }
};

export const Small: Story = {
  name: 'Imagem Pequena',
  args: {
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80&h=80&fit=crop',
    alt: 'Xícara de café',
    w: '80px',
    h: '80px',
    objectFit: 'cover'
  }
};

export const Gallery: Story = {
  name: 'Galeria de Exemplos',
  render: () => (
    <VStack spacing={6} align="start">
      <HStack spacing={4}>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=150&h=150&fit=crop"
          alt="Café 1"
          w="150px"
          h="150px"
          objectFit="cover"
        />
        <ImageWithFallback
          src="invalid-url"
          alt="Café 2"
          w="150px"
          h="150px"
          showEmptyText={true}
          emptyText="Foto não disponível"
        />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1559056199-641a0a45b0d3?w=150&h=150&fit=crop"
          alt="Café 3"
          w="150px"
          h="150px"
          objectFit="cover"
        />
      </HStack>
    </VStack>
  )
};

export const DifferentSizes: Story = {
  name: 'Tamanhos Diferentes',
  render: () => (
    <HStack spacing={4} align="start">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=100&h=100&fit=crop"
        alt="Pequeno"
        w="100px"
        h="100px"
        objectFit="cover"
      />
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1442512595711-298098ba34e4?w=200&h=150&fit=crop"
        alt="Médio"
        w="200px"
        h="150px"
        objectFit="cover"
      />
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=200&fit=crop"
        alt="Grande"
        w="300px"
        h="200px"
        objectFit="cover"
      />
    </HStack>
  )
};