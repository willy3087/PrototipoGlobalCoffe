import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider } from '@chakra-ui/react';
import { BrowserRouter } from 'react-router-dom';
import Negocios2 from './Negocios2';
import theme from '../styles/theme';
import { ThemeProvider } from '../contexts/ThemeContext';

const meta: Meta<typeof Negocios2> = {
  title: 'Pages/Negocios2',
  component: Negocios2,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Página de negócios avançada com KPIs detalhados, simulações de preços e análises de mercado para produtores.'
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
  name: 'Página de Negócios'
};

export const Mobile: Story = {
  name: 'Versão Mobile'
};

export const Tablet: Story = {
  name: 'Versão Tablet'
};