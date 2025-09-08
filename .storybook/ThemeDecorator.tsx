import React from 'react';
import { ChakraProvider } from '@chakra-ui/react';
import theme from '../src/styles/theme';

export const withTheme = (StoryFn: any) => (
  <ChakraProvider theme={theme}>
    <StoryFn />
  </ChakraProvider>
);