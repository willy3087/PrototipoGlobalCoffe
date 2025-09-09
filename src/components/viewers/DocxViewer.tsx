import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Text, 
  Heading, 
  Spinner, 
  Alert, 
  AlertIcon, 
  Button, 
  VStack, 
  HStack,
  Badge,
  useToast,
  Card,
  CardBody,
  Divider
} from '@chakra-ui/react';
import { BaseViewer } from '../common/BaseViewer';

interface DocxViewerProps {
  content: string;
  fileName?: string;
  filePath?: string;
}

export const DocxViewer: React.FC<DocxViewerProps> = ({ content, fileName, filePath }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [extractedText, setExtractedText] = useState<string>('');
  const [error, setError] = useState<string>('');
  const toast = useToast();

  // Função para detectar se o conteúdo é texto válido
  const isValidText = (text: string): boolean => {
    if (!text || text.length === 0) return false;
    
    // Verifica se contém caracteres legíveis
    const readablePattern = /[a-zA-Z0-9À-ÿ\s\p{P}]/u;
    const readableChars = text.match(readablePattern);
    
    return readableChars !== null && readableChars.length > text.length * 0.1;
  };

  // Função para tentar extrair texto do conteúdo
  const extractTextContent = async () => {
    try {
      setIsLoading(true);
      setError('');

      // Primeiro, verifica se o conteúdo já é texto válido
      if (content && isValidText(content)) {
        setExtractedText(content);
        setIsLoading(false);
        return;
      }

      // Se não há conteúdo válido, mostra opções alternativas
      setError('Este arquivo DOCX precisa ser processado para visualização.');
      setIsLoading(false);

    } catch (err) {
      console.error('Erro ao processar arquivo DOCX:', err);
      setError('Erro ao processar o arquivo DOCX');
      setIsLoading(false);
    }
  };

  useEffect(() => {
    extractTextContent();
  }, [content, filePath]);

  const handleDownload = () => {
    if (filePath) {
      // Constrói URL para download
      const baseUrl = window.location.origin;
      const cleanPath = filePath.startsWith('/') ? filePath : `/${filePath}`;
      const downloadUrl = `${baseUrl}${cleanPath}`;
      window.open(downloadUrl, '_blank');
    } else {
      toast({
        title: "Erro",
        description: "Caminho do arquivo não disponível",
        status: "error",
        duration: 3000,
      });
    }
  };

  const handleMcpExtraction = () => {
    toast({
      title: "MCP Extraction",
      description: "Use o MCP Office-PowerPoint-MCP-Server para extrair o texto: get_document_text(filename)",
      status: "info",
      duration: 5000,
      isClosable: true
    });
  };

  // Função para formatar texto extraído
  const formatExtractedText = (text: string) => {
    const paragraphs = text.split('\n\n').filter(p => p.trim());
    
    return paragraphs.map((paragraph, index) => {
      // Detecta se é um título (linha única, maiúscula ou com poucos caracteres)
      const isTitle = paragraph.length < 100 && 
                     (paragraph === paragraph.toUpperCase() || 
                      paragraph.split('\n').length === 1);
      
      if (isTitle) {
        return (
          <Heading 
            key={index} 
            as="h3" 
            size="md" 
            color="blue.600" 
            mb={3} 
            mt={index > 0 ? 6 : 0}
          >
            {paragraph.trim()}
          </Heading>
        );
      }
      
      return (
        <Text key={index} mb={4} color="gray.700" lineHeight="1.7" textAlign="justify">
          {paragraph.split('\n').map((line, lineIndex) => (
            <span key={lineIndex}>
              {line}
              {lineIndex < paragraph.split('\n').length - 1 && <br />}
            </span>
          ))}
        </Text>
      );
    });
  };

  return (
    <BaseViewer>
      <Box maxW="4xl" mx="auto">
        {/* Cabeçalho do arquivo */}
        {fileName && (
          <Box mb={6} pb={4} borderBottom="2px solid" borderColor="blue.100">
            <HStack justify="space-between" align="center">
              <Box>
                <Heading as="h1" size="xl" color="gray.900" mb={1}>
                  {fileName}
                </Heading>
                <HStack>
                  <Badge colorScheme="blue" variant="subtle">Documento Word</Badge>
                  <Badge colorScheme="green" variant="outline">.docx</Badge>
                </HStack>
              </Box>
              
              <Button 
                colorScheme="blue" 
                variant="solid" 
                onClick={handleDownload}
                size="sm"
              >
                📥 Download
              </Button>
            </HStack>
          </Box>
        )}

        {/* Loading State */}
        {isLoading && (
          <Box textAlign="center" py={12}>
            <Spinner size="lg" color="blue.500" thickness="4px" />
            <Text color="gray.600" mt={4} fontSize="lg">
              Processando documento...
            </Text>
          </Box>
        )}

        {/* Conteúdo Extraído */}
        {extractedText && !error && (
          <Card variant="outline" bg="white">
            <CardBody p={8}>
              <Box className="docx-content">
                {formatExtractedText(extractedText)}
              </Box>
            </CardBody>
          </Card>
        )}

        {/* Erro ou Instruções */}
        {error && (
          <VStack spacing={4} align="stretch">
            <Alert status="info" borderRadius="lg">
              <AlertIcon />
              <Box flex="1">
                <Text fontWeight="semibold" mb={2}>
                  Visualização de Documento DOCX
                </Text>
                <Text fontSize="sm">
                  Este arquivo Microsoft Word contém formatação complexa que requer processamento especializado.
                </Text>
              </Box>
            </Alert>

            {/* Opções de Ação */}
            <HStack spacing={4} justify="center">
              <Button 
                colorScheme="blue" 
                onClick={handleDownload}
                leftIcon={<span>📥</span>}
              >
                Baixar Arquivo
              </Button>
              
              <Button 
                colorScheme="green" 
                variant="outline"
                onClick={handleMcpExtraction}
                leftIcon={<span>🔧</span>}
              >
                Extrair Texto (MCP)
              </Button>
            </HStack>

            <Divider />

            {/* Instruções para Desenvolvedores */}
            <Card bg="gray.50" variant="outline">
              <CardBody>
                <Heading as="h4" size="sm" mb={3} color="gray.700">
                  💻 Para Desenvolvedores
                </Heading>
                <VStack align="start" spacing={2} fontSize="sm" color="gray.600">
                  <Text>
                    • <strong>MCP Extraction:</strong> Use <code style={{background: 'rgba(0,0,0,0.1)', padding: '2px 4px', borderRadius: '2px'}}>get_document_text(filename)</code>
                  </Text>
                  <Text>
                    • <strong>Conversão:</strong> Converta para PDF ou MD para visualização web
                  </Text>
                  <Text>
                    • <strong>Processamento:</strong> Use bibliotecas como python-docx ou mammoth.js
                  </Text>
                </VStack>
              </CardBody>
            </Card>
          </VStack>
        )}

        {/* Informações do Arquivo */}
        {filePath && (
          <Box mt={8} pt={4} borderTop="1px solid" borderColor="gray.200">
            <Text fontSize="sm" color="gray.500">
              <strong>📁 Localização:</strong> {filePath}
            </Text>
          </Box>
        )}
      </Box>
    </BaseViewer>
  );
};