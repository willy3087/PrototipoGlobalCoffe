import React, { useState, useEffect } from 'react';
import { Box, Text, Heading, Spinner, Alert, AlertIcon, UnorderedList, ListItem } from '@chakra-ui/react';
import { BaseViewer } from '../common/BaseViewer';

interface DocxViewerProps {
  content: string;
  fileName?: string;
  filePath?: string;
}

export const DocxViewer: React.FC<DocxViewerProps> = ({ content, fileName, filePath }) => {
  const [extractedContent, setExtractedContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');

  // Função para detectar se o conteúdo é binário
  const isBinaryContent = (text: string): boolean => {
    if (!text || text.length === 0) return false;
    // Procura por caracteres de controle comuns em arquivos binários
    const binaryPattern = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
    // Se mais de 30% dos primeiros 1000 caracteres forem não-ASCII, provavelmente é binário
    const sample = text.substring(0, 1000);
    let nonAsciiCount = 0;
    for (let i = 0; i < sample.length; i++) {
      if (sample.charCodeAt(i) > 127 || binaryPattern.test(sample[i])) {
        nonAsciiCount++;
      }
    }
    return (nonAsciiCount / sample.length) > 0.3;
  };

  useEffect(() => {
    const extractDocxContent = async () => {
      try {
        setIsLoading(true);
        setError('');

        // Se temos conteúdo e é texto válido (não binário), usá-lo
        if (content && content.trim() && !isBinaryContent(content)) {
          setExtractedContent(content);
          setIsLoading(false);
          return;
        }

        // Se o conteúdo é binário ou não existe, mostrar interface informativa
        if (!content || content.trim() === '' || isBinaryContent(content)) {
          setError('Arquivo DOCX detectado - visualização direta não disponível');
        } else {
          setError('Conteúdo do arquivo DOCX não disponível ou corrompido.');
        }
      } catch (err) {
        console.error('Erro no DocxViewer:', err);
        setError('Erro ao processar o arquivo DOCX');
      } finally {
        setIsLoading(false);
      }
    };

    extractDocxContent();
  }, [content, filePath]);

  const formatTextContent = (text: string) => {
    // Formatação básica do texto extraído
    const paragraphs = text.split('\n\n').filter(p => p.trim());
    
    return paragraphs.map((paragraph, index) => (
      <Text key={index} mb={4} color="gray.700" lineHeight="relaxed">
        {paragraph.split('\n').map((line, lineIndex) => (
          <span key={lineIndex}>
            {line}
            {lineIndex < paragraph.split('\n').length - 1 && <br />}
          </span>
        ))}
      </Text>
    ));
  };

  return (
    <BaseViewer>
      <Box maxW="4xl" mx="auto">
        {fileName && (
          <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
            <Text fontSize="sm" color="gray.500" mt={1}>Documento Microsoft Word (.docx)</Text>
          </Box>
        )}

        {isLoading && (
          <Box textAlign="center" py={8}>
            <Spinner size="lg" color="blue.500" />
            <Text ml={2} color="gray.600" mt={2}>Processando documento...</Text>
          </Box>
        )}

        {error && (
          <Box>
            <Alert status="info" mb={6}>
              <AlertIcon />
              <Box>
                <Text fontWeight="semibold" mb={2}>Visualização DOCX não disponível</Text>
                <Text fontSize="sm" mb={4}>
                  Arquivos Microsoft Word (.docx) contêm formatação complexa que requer ferramentas
                  especializadas para extração e visualização do texto.
                </Text>
                <Box fontSize="sm">
                  <Text fontWeight="semibold" mb={2}>Opções disponíveis:</Text>
                  <UnorderedList ml={4}>
                    <ListItem>
                      <strong>Download:</strong> Baixar o arquivo para abrir no Microsoft Word ou aplicativo compatível
                    </ListItem>
                    <ListItem>
                      <strong>MCP Extraction:</strong> Use o MCP word-document-server para extrair texto automaticamente
                    </ListItem>
                    <ListItem>
                      <strong>Conversão:</strong> Converter para .pdf ou .md para visualização no navegador
                    </ListItem>
                  </UnorderedList>
                </Box>
              </Box>
            </Alert>
            
            {/* Informações técnicas para desenvolvedores */}
            <Alert status="warning" size="sm">
              <AlertIcon />
              <Box fontSize="xs">
                <Text fontWeight="semibold">Para desenvolvedores:</Text>
                <Text>
                  Use o MCP: <code style={{ background: 'rgba(0,0,0,0.1)', padding: '1px 3px', borderRadius: '2px' }}>
                    get_document_text(filename)
                  </code> para extrair o conteúdo
                </Text>
              </Box>
            </Alert>
          </Box>
        )}

        {extractedContent && !error && (
          <Box bg="white">
            {formatTextContent(extractedContent)}
          </Box>
        )}

        {/* Informações do arquivo */}
        {filePath && (
          <Box mt={8} pt={6} borderTop="1px solid" borderColor="gray.200">
            <Text fontSize="sm" color="gray.500">
              <strong>Caminho:</strong> {filePath}
            </Text>
          </Box>
        )}
      </Box>
    </BaseViewer>
  );
};