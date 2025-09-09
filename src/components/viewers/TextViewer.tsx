import React from 'react';
import { Box, Text, Heading } from '@chakra-ui/react';
import { BaseViewer } from '../common/BaseViewer';

interface TextViewerProps {
  content: string;
  fileName?: string;
}

export const TextViewer: React.FC<TextViewerProps> = ({ content, fileName }) => {
  return (
    <BaseViewer>
      <Box maxW="4xl" mx="auto">
        {fileName && (
          <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
            <Text fontSize="sm" color="gray.500" mt={1}>Arquivo de Texto (.txt)</Text>
          </Box>
        )}
        
        <Box
          as="pre"
          bg="gray.50"
          p={6}
          borderRadius="md"
          border="1px solid"
          borderColor="gray.200"
          fontFamily="mono"
          fontSize="sm"
          lineHeight="relaxed"
          color="gray.800"
          whiteSpace="pre-wrap"
          overflowX="auto"
        >
          {content}
        </Box>
      </Box>
    </BaseViewer>
  );
};