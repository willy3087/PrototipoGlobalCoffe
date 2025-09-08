import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Text, Spinner, Alert, AlertIcon, Button, Flex, Heading } from '@chakra-ui/react';
import { ArrowBackIcon, WarningTwoIcon } from '@chakra-ui/icons';
import { MarkdownViewer } from '../components/viewers/MarkdownViewer';
import { MermaidViewer } from '../components/viewers/MermaidViewer';
import { DocxViewer } from '../components/viewers/DocxViewer';
import { PdfViewer } from '../components/viewers/PdfViewer';
import { BaseViewer } from '../components/common/BaseViewer';

interface Document {
  id: string;
  name: string;
  path: string;
  type: string;
  size?: number;
  content?: string;
}

// Função utilitária para determinar o tipo de arquivo
const getFileType = (fileName: string): 'md' | 'mmd' | 'docx' | 'pdf' | 'txt' | 'unknown' => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  
  switch (extension) {
    case 'md':
    case 'markdown':
      return 'md';
    case 'mmd':
    case 'mermaid':
      return 'mmd';
    case 'docx':
      return 'docx';
    case 'pdf':
      return 'pdf';
    case 'txt':
      return 'txt';
    default:
      return 'unknown';
  }
};

// Simulação de carregamento de documento - isso seria substituído por uma API real
const loadDocument = async (documentPath: string): Promise<Document | null> => {
  try {
    const fileName = documentPath.split('/').pop() || documentPath;
    const fileType = getFileType(fileName);
    
    // Para PDFs, não tentamos buscar conteúdo text
    if (fileType === 'pdf') {
      return {
        id: documentPath,
        name: fileName,
        path: documentPath,
        type: fileType,
        content: '' // PDFs não precisam de conteúdo text
      };
    }
    
    // Para outros tipos, tentamos buscar o conteúdo
    const response = await fetch(`/doc/${documentPath}`);
    if (!response.ok) {
      throw new Error('Documento não encontrado');
    }
    
    const content = await response.text();
    
    return {
      id: documentPath,
      name: fileName,
      path: documentPath,
      type: fileType,
      content
    };
  } catch (error) {
    console.error('Erro ao carregar documento:', error);
    return null;
  }
};

const DocumentViewer: React.FC = () => {
  const { '*': encodedPath } = useParams<{ '*': string }>();
  const navigate = useNavigate();
  const [document, setDocument] = useState<Document | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const loadDoc = async () => {
      if (!encodedPath) {
        setError('Caminho do documento não especificado');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError('');
        
        const doc = await loadDocument(decodeURIComponent(encodedPath));
        
        if (doc) {
          setDocument(doc);
        } else {
          setError('Documento não encontrado ou não pôde ser carregado');
        }
      } catch (err) {
        console.error('Erro ao carregar documento:', err);
        setError('Erro ao carregar o documento');
      } finally {
        setIsLoading(false);
      }
    };

    loadDoc();
  }, [encodedPath]);

  // Renderizar visualizador apropriado baseado no tipo de arquivo
  const renderViewer = () => {
    if (!document) {
      return null;
    }

    const fileType = getFileType(document.name);

    switch (fileType) {
      case 'md':
      case 'txt':
        return (
          <MarkdownViewer 
            content={document.content || ''} 
            fileName={document.name}
          />
        );
      
      case 'mmd':
        return (
          <MermaidViewer 
            content={document.content || ''} 
            fileName={document.name}
          />
        );
      
      case 'docx':
        return (
          <DocxViewer 
            content={document.content || ''} 
            fileName={document.name}
            filePath={document.path}
          />
        );
      
      case 'pdf':
        return (
          <PdfViewer 
            filePath={document.path}
            fileName={document.name}
          />
        );
      
      default:
        return (
          <BaseViewer>
            <Box maxW="4xl" mx="auto">
              <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
                <Heading as="h1" size="xl" color="gray.900">{document.name}</Heading>
                <Text fontSize="sm" color="gray.500" mt={1}>Tipo de arquivo não suportado</Text>
              </Box>
              
              <Alert status="warning" mb={6}>
                <AlertIcon />
                <Box>
                  <Text fontWeight="semibold" mb={2}>Visualizador não disponível</Text>
                  <Text fontSize="sm" mb={4}>
                    Este tipo de arquivo não possui um visualizador específico implementado.
                  </Text>
                  <Box fontSize="sm">
                    <Text fontWeight="semibold" mb={2}>Tipos suportados:</Text>
                    <ul style={{ marginLeft: '16px' }}>
                      <li>.md, .markdown - Documentos Markdown</li>
                      <li>.mmd, .mermaid - Diagramas Mermaid</li>
                      <li>.docx - Documentos Microsoft Word</li>
                      <li>.pdf - Documentos PDF</li>
                      <li>.txt - Arquivos de texto</li>
                    </ul>
                  </Box>
                </Box>
              </Alert>

              {/* Mostrar conteúdo bruto como fallback */}
              {document.content && (
                <details style={{ marginTop: '24px', background: '#F7FAFC', borderRadius: '8px' }}>
                  <summary style={{ 
                    cursor: 'pointer', 
                    padding: '16px', 
                    fontWeight: 500, 
                    color: '#4A5568'
                  }}>
                    Ver conteúdo bruto
                  </summary>
                  <Box p={4} pt={0}>
                    <Box as="pre" bg="white" border="1px solid" borderColor="gray.200" borderRadius="md" p={3} fontSize="sm" fontFamily="mono" overflowX="auto" whiteSpace="pre-wrap">
                      {document.content}
                    </Box>
                  </Box>
                </details>
              )}
            </Box>
          </BaseViewer>
        );
    }
  };

  if (isLoading) {
    return (
      <BaseViewer>
        <Box maxW="4xl" mx="auto">
          <Box textAlign="center" py={12}>
            <Spinner size="xl" color="blue.500" />
            <Text mt={4} fontSize="lg" color="gray.600">Carregando documento...</Text>
          </Box>
        </Box>
      </BaseViewer>
    );
  }

  if (error) {
    return (
      <BaseViewer>
        <Box maxW="4xl" mx="auto">
          <Alert status="error" mb={6}>
            <WarningTwoIcon />
            <Box ml={3}>
              <Text fontWeight="semibold" mb={2}>Erro ao carregar documento</Text>
              <Text fontSize="sm" mb={4}>{error}</Text>
              <Button
                leftIcon={<ArrowBackIcon />}
                onClick={() => navigate(-1)}
                colorScheme="red"
                variant="outline"
                size="sm"
              >
                Voltar
              </Button>
            </Box>
          </Alert>
        </Box>
      </BaseViewer>
    );
  }

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Header com navegação */}
      <Box bg="white" shadow="sm" borderBottom="1px solid" borderColor="gray.200">
        <Box maxW="7xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
          <Flex align="center" justify="space-between" h={16}>
            <Flex align="center">
              <Button
                leftIcon={<ArrowBackIcon />}
                onClick={() => navigate(-1)}
                variant="ghost"
                mr={4}
                color="gray.500"
                _hover={{ color: 'gray.700' }}
              >
                Voltar
              </Button>
              {document && (
                <Box>
                  <Heading as="h1" size="lg" color="gray.900">{document.name}</Heading>
                  <Text fontSize="sm" color="gray.500">
                    Tipo: {getFileType(document.name).toUpperCase()}
                  </Text>
                </Box>
              )}
            </Flex>
          </Flex>
        </Box>
      </Box>

      {/* Conteúdo do visualizador */}
      <Box flex={1}>
        {renderViewer()}
      </Box>
    </Box>
  );
};

export default DocumentViewer;