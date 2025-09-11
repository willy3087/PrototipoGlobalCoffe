import React, { useState, useEffect } from 'react';
import { Box, Text, Heading, Alert, AlertIcon, Spinner, Button } from '@chakra-ui/react';
import { BaseViewer } from '../common/BaseViewer';
import { WarningTwoIcon, ExternalLinkIcon } from '@chakra-ui/icons';

interface PdfViewerProps {
  filePath: string;
  fileName?: string;
}

export const PdfViewer: React.FC<PdfViewerProps> = ({ filePath, fileName }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Normalizar o caminho do arquivo
  const normalizedPath = filePath.startsWith('/') ? filePath : `/doc/${filePath}`;
  
  // Codificar a URL corretamente para caracteres especiais
  const encodeFilePath = (path: string) => {
    try {
      // Primeiro, dividir o caminho em partes
      const parts = path.split('/');
      // Codificar cada parte individualmente
      const encodedParts = parts.map(part => {
        // Preservar barras, mas codificar o resto
        if (part === '') return '';
        return encodeURIComponent(part);
      });
      
      // Reconstruir o caminho
      const encodedPath = encodedParts.join('/');
      return encodedPath.startsWith('/') ? encodedPath : `/${encodedPath}`;
    } catch (e) {
      console.error('Erro ao codificar caminho:', e);
      return path; // Retornar o caminho original em caso de erro
    }
  };
  
  const pdfUrl = encodeFilePath(normalizedPath);
  const directPdfUrl = pdfUrl.startsWith('/') ? `${window.location.origin}${pdfUrl}` : pdfUrl;
  
  // Verificar se o PDF existe
  useEffect(() => {
    const checkPdfExists = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const response = await fetch(directPdfUrl, { method: 'HEAD' });
        
        if (!response.ok) {
          throw new Error('Arquivo não encontrado');
        }
        
        // Verificar se o tipo de conteúdo é PDF
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/pdf')) {
          throw new Error('O arquivo não é um PDF válido');
        }
        
      } catch (err: unknown) {
        console.error('Erro ao carregar PDF:', err);
        const errorMessage = err instanceof Error ? err.message : 'Erro desconhecido ao carregar o documento';
        setError(`Não foi possível carregar o documento: ${errorMessage}`);
      } finally {
        setIsLoading(false);
      }
    };
    
    checkPdfExists();
  }, [directPdfUrl]);
  
  // Se estiver carregando, mostrar spinner
  if (isLoading) {
    return (
      <BaseViewer>
        <Box textAlign="center" py={12}>
          <Spinner size="xl" color="blue.500" />
          <Text mt={4} color="gray.600">Carregando documento PDF...</Text>
        </Box>
      </BaseViewer>
    );
  }
  
  // Se houver erro, mostrar mensagem de erro
  if (error) {
    return (
      <BaseViewer>
        <Box maxW="4xl" mx="auto" p={6}>
          <Alert status="error" mb={6}>
            <WarningTwoIcon mr={2} />
            <Box>
              <Text fontWeight="bold" mb={1}>Erro ao carregar o documento</Text>
              <Text fontSize="sm">{error}</Text>
            </Box>
          </Alert>
          
          <Box bg="white" p={6} borderRadius="lg" boxShadow="sm" borderWidth="1px">
            <Text mb={4}>Tente uma das seguintes opções:</Text>
            
            <Box mb={4}>
              <Button
                as="a"
                href={directPdfUrl}
                target="_blank"
                colorScheme="blue"
                leftIcon={<ExternalLinkIcon />}
                mb={2}
                width="100%"
              >
                Abrir PDF em uma nova aba
              </Button>
              <Text fontSize="xs" color="gray.500" textAlign="center">
                Isso pode funcionar mesmo que a visualização incorporada falhe
              </Text>
            </Box>
            
            <Box>
              <Text fontSize="sm" fontWeight="medium" mb={2}>Informações do arquivo:</Text>
              <Box bg="gray.50" p={3} borderRadius="md" fontSize="sm" fontFamily="mono">
                <Text><strong>Nome:</strong> {fileName || 'Não especificado'}</Text>
                <Text><strong>Caminho:</strong> {filePath}</Text>
                <Text><strong>URL:</strong> {directPdfUrl}</Text>
              </Box>
            </Box>
          </Box>
        </Box>
      </BaseViewer>
    );
  }

  return (
    <BaseViewer>
      <Box maxW="full" mx="auto">
        {fileName && (
          <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
            <Text fontSize="sm" color="gray.500" mt={1}>
              Documento PDF • 
              <Button 
                variant="link" 
                colorScheme="blue" 
                size="sm" 
                ml={2}
                as="a"
                href={directPdfUrl}
                target="_blank"
                leftIcon={<ExternalLinkIcon />}
              >
                Abrir em nova aba
              </Button>
            </Text>
          </Box>
        )}

        {/* Aviso sobre visualização */}
        <Alert status="info" mb={4}>
          <AlertIcon />
          <Box>
            <Text fontSize="sm">
              O PDF está sendo exibido em um visualizador incorporado. 
              Se a visualização não carregar corretamente, tente abrir o documento em uma nova aba.
            </Text>
          </Box>
        </Alert>

        {/* Iframe para exibir o PDF */}
        <Box
          as="iframe"
          src={`${pdfUrl}#toolbar=0&navpanes=0`}
          width="100%"
          height="800px"
          border="1px solid"
          borderColor="gray.200"
          borderRadius="lg"
          bg="white"
          title={`PDF: ${fileName || 'Documento'}`}
          onError={(e) => {
            console.error('Erro ao carregar o iframe do PDF:', e);
            setError('Não foi possível carregar a visualização do PDF');
          }}
        />

        {/* Informações do arquivo */}
        <Box mt={6} pt={4} borderTop="1px solid" borderColor="gray.200">
          <Text fontSize="sm" color="gray.500">
            <strong>Arquivo:</strong> {fileName || 'Não especificado'}
          </Text>
          <Text fontSize="xs" color="gray.400" fontFamily="mono" mt={1} wordBreak="break-all">
            {directPdfUrl}
          </Text>
        </Box>
      </Box>
    </BaseViewer>
  );
};