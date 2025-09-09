import React from 'react';
import { Box, Text, Heading, Alert, AlertIcon } from '@chakra-ui/react';
import ReactMarkdown from 'react-markdown';
import { BaseViewer } from '../common/BaseViewer';
import { MermaidViewer } from './MermaidViewer';

interface MarkdownViewerProps {
  content: string;
  fileName?: string;
}

// Função para extrair blocos Mermaid do markdown
const extractMermaidBlocks = (content: string): { mermaidBlocks: string[], cleanMarkdown: string } => {
  const mermaidRegex = /```mermaid\s*\n([\s\S]*?)\n```/g;
  const mermaidBlocks: string[] = [];
  let match;
  
  // Extrair todos os blocos Mermaid
  while ((match = mermaidRegex.exec(content)) !== null) {
    mermaidBlocks.push(match[1].trim());
  }
  
  // Remover blocos Mermaid do markdown
  const cleanMarkdown = content.replace(mermaidRegex, '<!-- MERMAID_PLACEHOLDER -->');
  
  return { mermaidBlocks, cleanMarkdown };
};

export const MarkdownViewer: React.FC<MarkdownViewerProps> = ({ content, fileName }) => {
  // Verificar se o conteúdo está vazio
  if (!content || content.trim() === '') {
    return (
      <BaseViewer>
        <Box maxW="4xl" mx="auto">
          {fileName && (
            <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
              <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
              <Text fontSize="sm" color="gray.500" mt={1}>Documento Markdown</Text>
            </Box>
          )}
          
          <Alert status="warning">
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Documento vazio</Text>
              <Text fontSize="sm" mt={1}>
                Este arquivo não contém conteúdo ou pode estar corrompido.
              </Text>
            </Box>
          </Alert>
        </Box>
      </BaseViewer>
    );
  }

  // Extrair blocos Mermaid
  const { mermaidBlocks, cleanMarkdown } = extractMermaidBlocks(content);
  
  return (
    <BaseViewer>
      <Box maxW="4xl" mx="auto">
        {fileName && (
          <Box mb={1} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
            <Text fontSize="sm" color="gray.500" mt={1}>
              Documento Markdown {mermaidBlocks.length > 0 && `(${mermaidBlocks.length} diagrama${mermaidBlocks.length > 1 ? 's' : ''})`}
            </Text>
          </Box>
        )}

        {/* Renderizar diagramas Mermaid encontrados */}
        {mermaidBlocks.map((mermaidCode, index) => (
          <Box key={index} mb={1}>
            <Text fontSize="sm" color="gray.600" mb={2} fontWeight="semibold">
              Diagrama {index + 1}
            </Text>
            <MermaidViewer content={mermaidCode} standalone={false} />
          </Box>
        ))}
        
        {/* Renderizar markdown restante (sem blocos Mermaid) */}
        {cleanMarkdown.replace(/<!-- MERMAID_PLACEHOLDER -->/g, '').trim() && (
          <Box
            mt={4}
            sx={{
              // Estilos customizados para o ReactMarkdown
              '& h1': {
                fontSize: '2xl',
                fontWeight: 'bold',
                color: 'gray.900',
                mb: 4,
                mt: 8
              },
              '& h2': {
                fontSize: 'xl',
                fontWeight: 'bold',
                color: 'gray.800',
                mb: 3,
                mt: 6
              },
              '& h3': {
                fontSize: 'lg',
                fontWeight: 'semibold',
                color: 'gray.800',
                mb: 2,
                mt: 4
              },
              '& h4': {
                fontSize: 'md',
                fontWeight: 'semibold',
                color: 'gray.700',
                mb: 2,
                mt: 3
              },
              '& p': {
                mb: 3,
                color: 'gray.700',
                lineHeight: 'relaxed'
              },
              '& a': {
                color: 'blue.600',
                textDecoration: 'underline',
                _hover: {
                  color: 'blue.800'
                }
              },
              '& code': {
                bg: 'gray.100',
                px: 1,
                borderRadius: 'sm',
                fontSize: 'sm',
                fontFamily: 'mono'
              },
              '& pre': {
                bg: 'gray.100',
                p: 3,
                borderRadius: 'md',
                overflowX: 'auto',
                fontSize: 'sm',
                fontFamily: 'mono',
                my: 2
              },
              '& ul, & ol': {
                ml: 4,
                mb: 3
              },
              '& li': {
                mb: 1
              },
              '& blockquote': {
                borderLeft: '4px solid',
                borderColor: 'blue.400',
                pl: 4,
                ml: 0,
                fontStyle: 'italic',
                color: 'gray.600',
                bg: 'blue.50',
                py: 2,
                my: 4
              },
              '& table': {
                width: 'full',
                borderCollapse: 'collapse',
                mb: 4,
                border: '1px solid',
                borderColor: 'gray.200'
              },
              '& th, & td': {
                border: '1px solid',
                borderColor: 'gray.200',
                p: 2,
                textAlign: 'left'
              },
              '& th': {
                bg: 'gray.50',
                fontWeight: 'semibold'
              },
              '& hr': {
                my: 6,
                borderColor: 'gray.300'
              }
            }}
          >
            <ReactMarkdown>
              {cleanMarkdown.replace(/<!-- MERMAID_PLACEHOLDER -->/g, '')}
            </ReactMarkdown>
          </Box>
        )}
      </Box>
    </BaseViewer>
  );
};