import React, { useState } from 'react';
import { 
  Box, 
  Text, 
  Heading, 
  Alert, 
  AlertIcon, 
  Button,
  HStack,
  Flex
} from '@chakra-ui/react';
import { FaDownload, FaFilePdf, FaFileWord } from 'react-icons/fa';
import { BaseViewer } from '../common/BaseViewer';

interface DocxViewerProps {
  content: string;
  fileName?: string;
  filePath?: string;
}

export const DocxViewer: React.FC<DocxViewerProps> = ({ content, fileName, filePath }) => {
  const [pdfError, setPdfError] = useState(false);

  // Construir URLs para download
  const getDocxUrl = () => {
    if (!filePath) return null;
    const baseUrl = window.location.origin;
    const cleanPath = filePath.startsWith('/') ? filePath : `/${filePath}`;
    // URL encode para caracteres especiais e espaços
    const encodedPath = encodeURI(cleanPath);
    return `${baseUrl}${encodedPath}`;
  };

  const getPdfUrl = () => {
    if (!filePath) return null;
    // Assume que existe uma versão PDF convertida com mesmo nome
    const pdfPath = filePath.replace('.docx', '.pdf').replace('.DOCX', '.pdf');
    const baseUrl = window.location.origin;
    const cleanPath = pdfPath.startsWith('/') ? pdfPath : `/${pdfPath}`;
    // URL encode para caracteres especiais e espaços
    const encodedPath = encodeURI(cleanPath);
    return `${baseUrl}${encodedPath}`;
  };

  const handleDocxDownload = () => {
    const docxUrl = getDocxUrl();
    if (docxUrl) {
      window.open(docxUrl, '_blank');
    }
  };

  const handlePdfDownload = () => {
    const pdfUrl = getPdfUrl();
    if (pdfUrl) {
      window.open(pdfUrl, '_blank');
    }
  };

  const handlePdfError = () => {
    setPdfError(true);
  };

  const pdfUrl = getPdfUrl();
  const docxUrl = getDocxUrl();

  return (
    <BaseViewer>
      <Box maxW="full" mx="auto">
        {/* Cabeçalho do arquivo */}
        {fileName && (
          <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Flex justify="space-between" align="center">
              <Box>
                <Heading as="h1" size="xl" color="gray.900">
                  {fileName}
                </Heading>
                <Text fontSize="sm" color="gray.500" mt={1}>
                  Documento Microsoft Word (.docx)
                </Text>
              </Box>
              
              {/* Botões de Download */}
              <HStack spacing={3}>
                <Button
                  variant="outline"
                  colorScheme="red"
                  size="sm"
                  leftIcon={<FaFilePdf />}
                  onClick={handlePdfDownload}
                  disabled={!pdfUrl}
                >
                  PDF
                </Button>
                <Button
                  variant="outline"
                  colorScheme="blue"
                  size="sm"
                  leftIcon={<FaFileWord />}
                  onClick={handleDocxDownload}
                  disabled={!docxUrl}
                >
                  DOCX
                </Button>
              </HStack>
            </Flex>
          </Box>
        )}

        {/* Aviso sobre visualização em PDF */}
        <Alert status="info" mb={4}>
          <AlertIcon />
          <Box>
            <Text fontSize="sm">
              Este documento DOCX está sendo exibido como PDF para melhor compatibilidade. 
              Se não carregar adequadamente, você pode baixar o arquivo usando os botões acima.
            </Text>
          </Box>
        </Alert>

        {/* Visualização do PDF */}
        {pdfUrl && !pdfError ? (
          <Box
            as="iframe"
            src={pdfUrl}
            width="100%"
            height="800px"
            border="1px solid"
            borderColor="gray.200"
            borderRadius="lg"
            bg="white"
            title={`PDF: ${fileName}`}
            onError={handlePdfError}
          />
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
            <FaFileWord size={48} color="#2563eb" style={{ margin: '0 auto 16px' }} />
            <Heading as="h3" size="md" color="gray.700" mb={4}>
              Visualização não disponível
            </Heading>
            <Text color="gray.600" mb={6}>
              O arquivo PDF não foi encontrado ou ainda não foi convertido.
              Use os botões de download para acessar o documento original.
            </Text>
            
            {/* Botões de download centralizados */}
            <HStack justify="center" spacing={4}>
              <Button
                leftIcon={<FaDownload />}
                colorScheme="red"
                variant="solid"
                onClick={handlePdfDownload}
                disabled={!pdfUrl}
              >
                Download PDF
              </Button>
              <Button
                leftIcon={<FaDownload />}
                colorScheme="blue"
                variant="solid"
                onClick={handleDocxDownload}
                disabled={!docxUrl}
              >
                Download DOCX
              </Button>
            </HStack>
          </Box>
        )}

        {/* Informações do arquivo */}
        {filePath && (
          <Box mt={6} pt={4} borderTop="1px solid" borderColor="gray.200">
            <Text fontSize="sm" color="gray.500">
              <strong>Arquivo original:</strong> {filePath}
            </Text>
            {pdfUrl && (
              <Text fontSize="sm" color="gray.500" mt={1}>
                <strong>Visualização PDF:</strong> {getPdfUrl()?.split('/').pop()}
              </Text>
            )}
          </Box>
        )}
      </Box>
    </BaseViewer>
  );
};