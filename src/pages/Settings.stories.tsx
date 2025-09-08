import type { Meta, StoryObj } from '@storybook/react';
import { ChakraProvider } from '@chakra-ui/react';
import { BrowserRouter } from 'react-router-dom';
import Settings from './Settings';
import theme from '../styles/theme';
import { ThemeProvider } from '../contexts/ThemeContext';

const meta: Meta<typeof Settings> = {
  title: 'Pages/Settings',
  component: Settings,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Página de configurações do sistema com abas para perfil, APIs, notificações, preferências e dados do produtor.'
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
  name: 'Página de Configurações'
};

export const ProfileTab: Story = {
  name: 'Aba Perfil',
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Simula clique na primeira aba (Perfil)
    const profileTab = canvasElement.querySelector('[data-index="0"]');
    if (profileTab) {
      (profileTab as HTMLElement).click();
    }
  }
};

export const APIsTab: Story = {
  name: 'Aba APIs',
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Simula clique na segunda aba (APIs)
    const apisTab = canvasElement.querySelector('[data-index="1"]');
    if (apisTab) {
      (apisTab as HTMLElement).click();
    }
  }
};

export const NotificationsTab: Story = {
  name: 'Aba Notificações',
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Simula clique na terceira aba (Notificações)
    const notificationsTab = canvasElement.querySelector('[data-index="2"]');
    if (notificationsTab) {
      (notificationsTab as HTMLElement).click();
    }
  }
};

export const PreferencesTab: Story = {
  name: 'Aba Preferências',
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Simula clique na quarta aba (Preferências)
    const preferencesTab = canvasElement.querySelector('[data-index="3"]');
    if (preferencesTab) {
      (preferencesTab as HTMLElement).click();
    }
  }
};

export const ProducerDataTab: Story = {
  name: 'Aba Dados do Produtor',
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Simula clique na quinta aba (Dados do Produtor)
    const producerTab = canvasElement.querySelector('[data-index="4"]');
    if (producerTab) {
      (producerTab as HTMLElement).click();
    }
  }
};

export const Mobile: Story = {
  name: 'Versão Mobile'
};

export const Tablet: Story = {
  name: 'Versão Tablet'
};