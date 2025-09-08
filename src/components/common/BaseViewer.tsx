import React from 'react';
import { Box } from '@chakra-ui/react';

interface BaseViewerProps {
  children: React.ReactNode;
  className?: string;
}

export const BaseViewer: React.FC<BaseViewerProps> = ({ children, className = '' }) => {
  return (
    <Box 
      p={12} // 48px padding interno (12 * 4px = 48px)
      bg="white"
      minH="100vh"
      className={className}
    >
      {children}
    </Box>
  );
};