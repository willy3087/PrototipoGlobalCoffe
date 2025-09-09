import React from 'react';
import { Box, Text, Heading, Alert, AlertIcon, Button, Flex } from '@chakra-ui/react';
import { FaDownload, FaExternalLinkAlt } from 'react-icons/fa';
import { BaseViewer } from '../common/BaseViewer';

interface HtmlViewerProps {
  filePath: string;
  fileName?: string;
}

export const HtmlViewer: React.FC<HtmlViewerProps> = ({ filePath, fileName }) => {
  const htmlUrl = filePath.startsWith('/') ? filePath : `/doc/${filePath}`;

  const handleDownload = () => {
    window.open(htmlUrl, '_blank');
  };

  const handleOpenNewTab = () => {
    window.open(htmlUrl, '_blank');
  };

  return (
    <BaseViewer>
      <Box maxW="full" mx="auto">
        {fileName && (
          <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Flex justify="space-between" align="center">
              <Box>
                <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
                <Text fontSize="sm" color="gray.500" mt={1}>Documento HTML</Text>
              </Box>
              <Flex gap={2}>
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<FaExternalLinkAlt />}
                  onClick={handleOpenNewTab}
                >
                  Nova Aba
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

        {/* Aviso sobre visualização */}
        <Alert status="info" mb={4}>
          <AlertIcon />
          <Box>
            <Text fontSize="sm">
              O documento HTML será exibido em um visualizador incorporado com restrições de segurança. 
              Para melhor experiência, use o botão "Nova Aba".
            </Text>
          </Box>
        </Alert>

        {/* Iframe para exibir o HTML */}
        <Box
          as="iframe"
          src={htmlUrl}
          width="100%"
          height="800px"
          border="1px solid"
          borderColor="gray.200"
          borderRadius="lg"
          bg="white"
          title={`HTML: ${fileName}`}
          sandbox="allow-same-origin allow-scripts allow-forms allow-links"
        />

        {/* Informações do arquivo */}
        <Box mt={6} p={4} bg="blue.50" borderRadius="md" borderLeft="4px solid" borderLeftColor="blue.400">
          <Text fontSize="sm" color="gray.600">
            <strong>Tipo:</strong> HyperText Markup Language (HTML)
          </Text>
          <Text fontSize="sm" color="gray.600" mt={1}>
            <strong>Caminho:</strong> {filePath}
          </Text>
          <Text fontSize="sm" color="gray.600" mt={1}>
            <strong>Segurança:</strong> Visualização em sandbox para proteção
          </Text>
        </Box>
      </Box>
    </BaseViewer>
  );
};