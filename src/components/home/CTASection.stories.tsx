import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider } from '@chakra-ui/react';
import CTASection from './CTASection';
import theme from '../../styles/theme';

const meta: Meta<typeof CTASection> = {
  title: 'Components/Home/CTASection',
  component: CTASection,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Seção de call-to-action da página inicial, incentivando o usuário a começar o teste grátis ou falar com um especialista.'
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
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'CTA Padrão'
};

export const Mobile: Story = {
  name: 'Versão Mobile'
};

export const Tablet: Story = {
  name: 'Versão Tablet'
};