import React, { useState, useEffect } from 'react';
import { Box, Text, Heading, Spinner, Alert, AlertIcon, Button, Flex } from '@chakra-ui/react';
import { FaDownload, FaExpand, FaCompress } from 'react-icons/fa';
import { BaseViewer } from '../common/BaseViewer';

interface SvgViewerProps {
  filePath: string;
  fileName?: string;
}

export const SvgViewer: React.FC<SvgViewerProps> = ({ filePath, fileName }) => {
  const [svgContent, setSvgContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const loadSvg = async () => {
      try {
        setLoading(true);
        setError('');
        
        const svgUrl = filePath.startsWith('/') ? filePath : `/doc/${filePath}`;
        const response = await fetch(svgUrl);
        
        if (!response.ok) {
          throw new Error(`Erro ao carregar SVG: ${response.status}`);
        }
        
        const content = await response.text();
        setSvgContent(content);
      } catch (err) {
        console.error('Erro ao carregar SVG:', err);
        setError(err instanceof Error ? err.message : 'Erro desconhecido');
      } finally {
        setLoading(false);
      }
    };

    loadSvg();
  }, [filePath]);

  const handleDownload = () => {
    const svgUrl = filePath.startsWith('/') ? filePath : `/doc/${filePath}`;
    window.open(svgUrl, '_blank');
  };

  if (loading) {
    return (
      <BaseViewer>
        <Flex justify="center" align="center" h="400px" direction="column">
          <Spinner size="xl" color="blue.500" />
          <Text mt={4} color="gray.600">Carregando diagrama SVG...</Text>
        </Flex>
      </BaseViewer>
    );
  }

  if (error) {
    return (
      <BaseViewer>
        <Box maxW="4xl" mx="auto">
          {fileName && (
            <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
              <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
              <Text fontSize="sm" color="gray.500" mt={1}>Diagrama SVG</Text>
            </Box>
          )}
          
          <Alert status="error">
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Erro ao carregar SVG</Text>
              <Text fontSize="sm" mt={1}>{error}</Text>
              <Button size="sm" mt={2} onClick={handleDownload}>
                Tentar download
              </Button>
            </Box>
          </Alert>
        </Box>
      </BaseViewer>
    );
  }

  return (
    <BaseViewer>
      <Box maxW={fullscreen ? "full" : "6xl"} mx="auto">
        {fileName && (
          <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Flex justify="space-between" align="center">
              <Box>
                <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
                <Text fontSize="sm" color="gray.500" mt={1}>Diagrama SVG</Text>
              </Box>
              <Flex gap={2}>
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={fullscreen ? <FaCompress /> : <FaExpand />}
                  onClick={() => setFullscreen(!fullscreen)}
                >
                  {fullscreen ? 'Reduzir' : 'Expandir'}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<FaDownload />}
                  onClick={handleDownload}
                >
                  Download
                </Button>
              </Flex>
            </Flex>
          </Box>
        )}

        <Box
          bg="white"
          border="1px solid"
          borderColor="gray.200"
          borderRadius="lg"
          overflow="hidden"
          position="relative"
        >
          <Box
            p={fullscreen ? 2 : 6}
            textAlign="center"
            bg="gray.50"
            minH={fullscreen ? "80vh" : "400px"}
            display="flex"
            alignItems="center"
            justifyContent="center"
            overflow="auto"
          >
            <Box
              dangerouslySetInnerHTML={{ __html: svgContent }}
              sx={{
                '& svg': {
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block'
                }
              }}
            />
          </Box>
        </Box>

        {/* Informações do arquivo */}
        <Box mt={6} p={4} bg="blue.50" borderRadius="md" borderLeft="4px solid" borderLeftColor="blue.400">
          <Text fontSize="sm" color="gray.600">
            <strong>Tipo:</strong> Scalable Vector Graphics (SVG)
          </Text>
          <Text fontSize="sm" color="gray.600" mt={1}>
            <strong>Caminho:</strong> {filePath}
          </Text>
          <Text fontSize="sm" color="gray.600" mt={1}>
            <strong>Vantagem:</strong> Imagem vetorial escalável sem perda de qualidade
          </Text>
        </Box>
      </Box>
    </BaseViewer>
  );
};