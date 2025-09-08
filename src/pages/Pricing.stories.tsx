import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider } from '@chakra-ui/react';
import { BrowserRouter } from 'react-router-dom';
import Pricing from './Pricing';
import theme from '../styles/theme';
import { ThemeProvider } from '../contexts/ThemeContext';

const meta: Meta<typeof Pricing> = {
  title: 'Pages/Pricing',
  component: Pricing,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Página de preços e planos da plataforma, com opções para diferentes tipos de produtores.'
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
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Página de Preços'
};

export const Mobile: Story = {
  name: 'Versão Mobile'
};

export const Tablet: Story = {
  name: 'Versão Tablet'
};