import React from 'react';
import { Box, Text, Heading, Alert, AlertIcon } from '@chakra-ui/react';
import { BaseViewer } from '../common/BaseViewer';

interface PdfViewerProps {
  filePath: string;
  fileName?: string;
}

export const PdfViewer: React.FC<PdfViewerProps> = ({ filePath, fileName }) => {
  // Construir a URL do PDF
  const pdfUrl = filePath.startsWith('/') ? filePath : `/doc/${filePath}`;

  return (
    <BaseViewer>
      <Box maxW="full" mx="auto">
        {fileName && (
          <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
            <Text fontSize="sm" color="gray.500" mt={1}>Documento PDF</Text>
          </Box>
        )}

        {/* Aviso sobre visualização */}
        <Alert status="info" mb={4}>
          <AlertIcon />
          <Box>
            <Text fontSize="sm">
              O PDF será exibido em um visualizador incorporado. Se não carregar adequadamente, 
              você pode <Text as="a" href={pdfUrl} target="_blank" color="blue.500" textDecoration="underline">
                abrir em nova aba
              </Text>.
            </Text>
          </Box>
        </Alert>

        {/* Iframe para exibir o PDF */}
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
        />

        {/* Informações do arquivo */}
        <Box mt={6} pt={4} borderTop="1px solid" borderColor="gray.200">
          <Text fontSize="sm" color="gray.500">
            <strong>Caminho:</strong> {filePath}
          </Text>
          <Text fontSize="sm" color="gray.500" mt={1}>
            <strong>Tipo:</strong> PDF (Portable Document Format)
          </Text>
        </Box>
      </Box>
    </BaseViewer>
  );
};