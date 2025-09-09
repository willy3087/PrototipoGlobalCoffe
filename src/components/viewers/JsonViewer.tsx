import React, { useState } from 'react';
import { Box, Text, Heading, Alert, AlertIcon, Button } from '@chakra-ui/react';
import { BaseViewer } from '../common/BaseViewer';

interface JsonViewerProps {
  content: string;
  fileName?: string;
}

export const JsonViewer: React.FC<JsonViewerProps> = ({ content, fileName }) => {
  const [jsonData, setJsonData] = useState<any>(null);
  const [error, setError] = useState<string>('');
  const [showRaw, setShowRaw] = useState(false);

  React.useEffect(() => {
    try {
      const parsed = JSON.parse(content);
      setJsonData(parsed);
      setError('');
    } catch (err) {
      setError('Erro ao analisar JSON: arquivo pode estar malformado');
      setJsonData(null);
    }
  }, [content]);

  const renderJsonValue = (value: any, depth: number = 0): React.ReactNode => {
    const indentStyle = { marginLeft: `${depth * 20}px` };
    
    if (value === null) {
      return <Text as="span" color="gray.500" fontWeight="bold">null</Text>;
    }
    
    if (typeof value === 'boolean') {
      return <Text as="span" color="blue.600" fontWeight="bold">{value.toString()}</Text>;
    }
    
    if (typeof value === 'number') {
      return <Text as="span" color="purple.600" fontWeight="bold">{value}</Text>;
    }
    
    if (typeof value === 'string') {
      return <Text as="span" color="green.600">"{value}"</Text>;
    }
    
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return <Text as="span" color="gray.600">[]</Text>;
      }
      
      return (
        <Box>
          <Text as="span" color="gray.600">[</Text>
          {value.map((item, index) => (
            <Box key={index} style={indentStyle} ml={4}>
              <Text as="span" color="gray.400">{index}: </Text>
              {renderJsonValue(item, depth + 1)}
              {index < value.length - 1 && <Text as="span" color="gray.600">,</Text>}
            </Box>
          ))}
          <Text as="span" color="gray.600">]</Text>
        </Box>
      );
    }
    
    if (typeof value === 'object') {
      const keys = Object.keys(value);
      if (keys.length === 0) {
        return <Text as="span" color="gray.600">{"{}"}</Text>;
      }
      
      return (
        <Box>
          <Text as="span" color="gray.600">{"{"}</Text>
          {keys.map((key, index) => (
            <Box key={key} style={indentStyle} ml={4}>
              <Text as="span" color="red.600" fontWeight="semibold">"{key}"</Text>
              <Text as="span" color="gray.600">: </Text>
              {renderJsonValue(value[key], depth + 1)}
              {index < keys.length - 1 && <Text as="span" color="gray.600">,</Text>}
            </Box>
          ))}
          <Text as="span" color="gray.600">{"}"}</Text>
        </Box>
      );
    }
    
    return <Text as="span">{String(value)}</Text>;
  };

  return (
    <BaseViewer>
      <Box maxW="6xl" mx="auto">
        {fileName && (
          <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
            <Text fontSize="sm" color="gray.500" mt={1}>Arquivo JSON</Text>
          </Box>
        )}

        {error ? (
          <Alert status="error" mb={4}>
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Erro no JSON</Text>
              <Text fontSize="sm" mt={1}>{error}</Text>
            </Box>
          </Alert>
        ) : (
          <Box mb={4}>
            <Button 
              size="sm" 
              onClick={() => setShowRaw(!showRaw)}
              colorScheme="blue"
              variant="outline"
            >
              {showRaw ? 'Visualização Estruturada' : 'Código Fonte'}
            </Button>
          </Box>
        )}

        {showRaw || error ? (
          <Box
            as="pre"
            bg="gray.50"
            p={6}
            borderRadius="md"
            border="1px solid"
            borderColor="gray.200"
            fontFamily="mono"
            fontSize="sm"
            lineHeight="relaxed"
            color="gray.800"
            whiteSpace="pre-wrap"
            overflowX="auto"
          >
            {content}
          </Box>
        ) : (
          jsonData && (
            <Box
              bg="white"
              p={6}
              borderRadius="md"
              border="1px solid"
              borderColor="gray.200"
              fontFamily="mono"
              fontSize="sm"
              lineHeight="relaxed"
              overflowX="auto"
            >
              {renderJsonValue(jsonData)}
            </Box>
          )
        )}

        {/* Informações de estatísticas do JSON */}
        {jsonData && !error && (
          <Box mt={6} p={4} bg="blue.50" borderRadius="md" borderLeft="4px solid" borderLeftColor="blue.400">
            <Text fontSize="sm" color="gray.600">
              <strong>Estatísticas:</strong> {Object.keys(jsonData).length} propriedades principais
            </Text>
          </Box>
        )}
      </Box>
    </BaseViewer>
  );
};