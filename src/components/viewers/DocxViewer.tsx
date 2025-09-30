import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Text, 
  Heading, 
  Alert, 
  AlertIcon, 
  Button,
  HStack,
  Flex,
  Spinner,
  useToast,
  Tooltip,
  VStack
} from '@chakra-ui/react';
import { FaFilePdf, FaFileWord, FaExclamationTriangle } from 'react-icons/fa';
import { BaseViewer } from '../common/BaseViewer';

type FileStatus = {
  docxExists: boolean;
  pdfExists: boolean;
  loading: boolean;
  error?: string;
};

interface DocxViewerProps {
  content?: string;
  fileName?: string;
  filePath?: string;
}

export const DocxViewer: React.FC<DocxViewerProps> = ({ fileName, filePath }) => {
  const [status, setStatus] = useState<FileStatus>({ 
    docxExists: false, 
    pdfExists: false, 
    loading: true 
  });
  const [isPdfLoading, setIsPdfLoading] = useState(true);
  const [pdfError, setPdfError] = useState(false);
  const toast = useToast();

  // Função para verificar a existência de um arquivo
  const checkFileExists = async (url: string): Promise<boolean> => {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      return response.ok;
    } catch (error) {
      console.error(`Erro ao verificar arquivo ${url}:`, error);
      return false;
    }
  };

  // Verificar existência dos arquivos ao montar o componente
  useEffect(() => {
    const checkFiles = async () => {
      if (!filePath) {
        setStatus({
          docxExists: false,
          pdfExists: false,
          loading: false,
          error: 'Caminho do arquivo não especificado'
        });
        return;
      }

      try {
        setStatus(prev => ({ ...prev, loading: true }));
        
        // Verificar DOCX
        const docxUrl = getDocxUrl();
        const docxExists = docxUrl ? await checkFileExists(docxUrl) : false;
        
        // Verificar PDF
        const pdfUrl = getPdfUrl();
        const pdfExists = pdfUrl ? await checkFileExists(pdfUrl) : false;
        
        setStatus({
          docxExists,
          pdfExists,
          loading: false
        });

        // Mostrar aviso se nenhum arquivo for encontrado
        if (!docxExists && !pdfExists) {
          toast({
            title: 'Arquivo não encontrado',
            description: 'O documento solicitado não foi encontrado no servidor.',
            status: 'error',
            duration: 5000,
            isClosable: true,
          });
        }
      } catch (error) {
        console.error('Erro ao verificar arquivos:', error);
        setStatus({
          docxExists: false,
          pdfExists: false,
          loading: false,
          error: 'Erro ao verificar a disponibilidade do arquivo'
        });
      }
    };

    checkFiles();
  }, [filePath, toast]);

  // Função para normalizar e codificar caminhos de arquivo
  const normalizePath = (path: string): string => {
    if (!path) return '';
    
    try {
      // Remove caracteres inválidos e normaliza espaços
      let cleanPath = path.replace(/[\x00-\x1F\x7F\s]+/g, ' ').trim();
      
      // Remove caracteres especiais problemáticos
      cleanPath = cleanPath
        .replace(/[\u2018\u2019\u201A\u201B\u2032\u2035]/g, "'")
        .replace(/[\u201C\u201D\u201E\u201F\u2033\u2036]/g, '"')
        .replace(/[\u2013\u2014]/g, '-')
        .replace(/[\u2026]/g, '...');
      
      // Codifica cada segmento do caminho
      return cleanPath.split('/')
        .map(segment => encodeURIComponent(segment))
        .join('/');
    } catch (error) {
      console.error('Erro ao normalizar caminho:', error);
      return path; // Retorna o caminho original em caso de erro
    }
  };

  // Construir URLs para download
  const getDocxUrl = (): string | null => {
    if (!filePath) return null;
    try {
      const baseUrl = window.location.origin;
      const cleanPath = filePath.startsWith('/') ? filePath : `/${filePath}`;
      const encodedPath = normalizePath(cleanPath);
      return `${baseUrl}${encodedPath}`;
    } catch (error) {
      console.error('Erro ao gerar URL do DOCX:', error);
      return null;
    }
  };

  const getPdfUrl = (): string | null => {
    if (!filePath) return null;
    try {
      // Tenta diferentes variações de extensão
      const pdfPath = filePath.replace(/\.(docx|DOCX|doc|DOC)$/i, '.pdf');
      const baseUrl = window.location.origin;
      const cleanPath = pdfPath.startsWith('/') ? pdfPath : `/${pdfPath}`;
      const encodedPath = normalizePath(cleanPath);
      return `${baseUrl}${encodedPath}`;
    } catch (error) {
      console.error('Erro ao gerar URL do PDF:', error);
      return null;
    }
  };

  const handleDocxDownload = () => {
    const docxUrl = getDocxUrl();
    if (docxUrl) {
      window.open(docxUrl, '_blank');
    } else {
      toast({
        title: 'Erro ao baixar',
        description: 'Não foi possível gerar o link de download do documento DOCX.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  const handlePdfDownload = () => {
    const pdfUrl = getPdfUrl();
    if (pdfUrl) {
      window.open(pdfUrl, '_blank');
    } else {
      toast({
        title: 'Erro ao baixar',
        description: 'Não foi possível gerar o link de download do PDF.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };


  // Desestruturação do status para facilitar o uso
  const { error, docxExists, pdfExists } = status;

  // Mostrar loading enquanto verifica os arquivos
  if (status.loading) {
    return (
      <BaseViewer>
        <Box textAlign="center" py={12}>
          <Spinner size="xl" color="blue.500" />
          <Text mt={4} color="gray.600">Verificando disponibilidade do documento...</Text>
        </Box>
      </BaseViewer>
    );
  }

  // Mostrar erro se não encontrar nenhum arquivo
  if ((!docxExists && !pdfExists) || error) {
    return (
      <BaseViewer>
        <Box maxW="4xl" mx="auto" p={6}>
          <Alert status="error" mb={6}>
            <AlertIcon as={FaExclamationTriangle} />
            <Box>
              <Text fontWeight="bold" mb={1}>Documento não disponível</Text>
              <Text fontSize="sm">
                {error || 'O documento solicitado não foi encontrado ou não está disponível no momento.'}
              </Text>
            </Box>
          </Alert>
          
          {filePath && (
            <Box bg="white" p={6} borderRadius="lg" boxShadow="sm" borderWidth="1px">
              <Text fontSize="sm" fontWeight="medium" mb={2}>Detalhes do erro:</Text>
              <Box bg="gray.50" p={3} borderRadius="md" fontSize="sm" fontFamily="mono">
                <Text><strong>Nome do arquivo:</strong> {fileName || 'Não especificado'}</Text>
                <Text><strong>Caminho:</strong> {filePath}</Text>
                <Text><strong>URL do DOCX:</strong> {getDocxUrl() || 'Não disponível'}</Text>
                <Text><strong>URL do PDF:</strong> {getPdfUrl() || 'Não disponível'}</Text>
              </Box>
            </Box>
          )}
        </Box>
      </BaseViewer>
    );
  }

  return (
    <BaseViewer>
      <VStack align="stretch" spacing={6} maxW="full" mx="auto" p={4}>
        {/* Cabeçalho do arquivo */}
        {fileName && (
          <Box mb={4} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Flex justify="space-between" align="flex-start" direction={{ base: 'column', md: 'row' }} gap={4}>
              <Box flex="1">
                <Heading as="h1" size="xl" color="gray.900" mb={2}>
                  {fileName}
                </Heading>
                <Flex align="center" color="gray.500" fontSize="sm" flexWrap="wrap" gap={2}>
                  <Box as="span" display="inline-flex" alignItems="center">
                    <FaFileWord style={{ marginRight: '4px' }} />
                    Documento Word
                  </Box>
                  {!status.pdfExists && (
                    <Tooltip 
                      label="A versão PDF deste documento não foi encontrada. A visualização pode não estar disponível." 
                      hasArrow
                    >
                      <Box as="span" display="inline-flex" alignItems="center" color="orange.500" ml={2}>
                        <FaExclamationTriangle style={{ marginRight: '4px' }} />
                        PDF não disponível
                      </Box>
                    </Tooltip>
                  )}
                </Flex>
              </Box>
              
              {/* Botões de Download */}
              <HStack spacing={3} flexWrap="wrap" justify={{ base: 'flex-start', md: 'flex-end' }}>
                {status.pdfExists && (
                  <Tooltip label="Baixar versão PDF">
                    <Button
                      variant="outline"
                      colorScheme="red"
                      size="sm"
                      leftIcon={<FaFilePdf />}
                      onClick={handlePdfDownload}
                    >
                      Baixar PDF
                    </Button>
                  </Tooltip>
                )}
                {status.docxExists && (
                  <Tooltip label="Baixar documento original">
                    <Button
                      variant="outline"
                      colorScheme="blue"
                      size="sm"
                      leftIcon={<FaFileWord />}
                      onClick={handleDocxDownload}
                    >
                      Baixar DOCX
                    </Button>
                  </Tooltip>
                )}
              </HStack>
            </Flex>
          </Box>
        )}
        {/* Conteúdo do visualizador */}
        {status.pdfExists && !pdfError ? (
          <Box position="relative" height="800px" borderRadius="lg" overflow="hidden" boxShadow="sm" border="1px solid" borderColor="gray.200">
            {isPdfLoading && (
              <Box
                position="absolute"
                top="0"
                left="0"
                right="0"
                bottom="0"
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                bg="gray.50"
                zIndex={1}
              >
                <Spinner size="xl" color="blue.500" mb={4} />
                <Text color="gray.600">Carregando visualização do documento...</Text>
                <Text fontSize="sm" color="gray.500" mt={2} textAlign="center">
                  Isso pode levar alguns instantes
                </Text>
              </Box>
            )}
            <Box
              as="iframe"
              src={`${getPdfUrl()}#toolbar=0&navpanes=0`}
              width="100%"
              height="100%"
              border="none"
              bg="white"
              title={`Visualização: ${fileName || 'Documento'}`}
              onError={() => {
                console.error('Erro ao carregar o PDF');
                setPdfError(true);
                toast({
                  title: 'Erro ao carregar visualização',
                  description: 'Não foi possível carregar a visualização do documento. Tente baixar o arquivo.',
                  status: 'error',
                  duration: 5000,
                  isClosable: true,
                });
              }}
              onLoad={() => setIsPdfLoading(false)}
              style={{ 
                display: isPdfLoading ? 'none' : 'block',
                opacity: isPdfLoading ? 0 : 1,
                transition: 'opacity 0.3s ease-in-out'
              }}
            />
          </Box>
        ) : (
          /* Fallback quando PDF não está disponível */
          <Box
            p={8}
            border="2px dashed"
            borderColor="gray.300"
            borderRadius="lg"
            textAlign="center"
            bg="gray.50"
          >
            <Alert status="warning" mb={4}>
              <AlertIcon />
              <Box>
                <Text fontWeight="bold">Visualização não disponível</Text>
                <Text fontSize="sm">
                  {pdfError 
                    ? 'Ocorreu um erro ao carregar a visualização do PDF.' 
                    : 'A visualização deste documento não está disponível no momento.'}
                </Text>
              </Box>
            </Alert>
            
            <VStack spacing={4} mt={6}>
              <FaFileWord size={48} color="#2563eb" style={{ margin: '0 auto 16px' }} />
              <Heading as="h3" size="md" color="gray.700" mb={4}>
                {fileName || 'Documento Word'}
              </Heading>
              
              <Text color="gray.600" mb={6}>
                {pdfError
                  ? 'Ocorreu um erro ao tentar carregar a visualização do documento.'
                  : 'Este documento não possui uma visualização disponível no momento.'}
              </Text>
              
              <HStack spacing={4} justify="center">
                {status.docxExists && (
                  <Button
                    leftIcon={<FaFileWord />}
                    colorScheme="blue"
                    variant="outline"
                    onClick={handleDocxDownload}
                  >
                    Baixar DOCX
                  </Button>
                )}
                
                {status.pdfExists && (
                  <Button
                    leftIcon={<FaFilePdf />}
                    colorScheme="red"
                    variant="outline"
                    onClick={handlePdfDownload}
                  >
                    Baixar PDF
                  </Button>
                )}
              </HStack>
              
              {process.env.NODE_ENV === 'development' && (
                <Box mt={8} textAlign="left" fontSize="sm" color="gray.500">
                  <Text fontWeight="bold" mb={2}>Informações de depuração:</Text>
                  <Box fontFamily="mono" p={3} bg="gray.50" borderRadius="md">
                    <Text>Arquivo: {filePath || 'Não especificado'}</Text>
                    <Text>URL do DOCX: {getDocxUrl() || 'Não disponível'}</Text>
                    <Text>URL do PDF: {getPdfUrl() || 'Não disponível'}</Text>
                    {pdfError && <Text color="red.500">Erro ao carregar o PDF</Text>}
                  </Box>
                </Box>
              )}
            </VStack>
          </Box>
        )}
      </VStack>
    </BaseViewer>
  );
};