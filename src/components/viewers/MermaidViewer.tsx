import React, { useEffect, useRef, useState } from 'react';
import { Box, Text, Heading, Spinner, Alert, AlertIcon } from '@chakra-ui/react';
import { BaseViewer } from '../common/BaseViewer';

interface MermaidViewerProps {
  content: string;
  fileName?: string;
}

export const MermaidViewer: React.FC<MermaidViewerProps> = ({ content, fileName }) => {
  const diagramRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const renderDiagram = async () => {
      try {
        setIsLoading(true);
        setError('');

        if (diagramRef.current) {
          // Limpar o conteúdo anterior
          diagramRef.current.innerHTML = '';
          
          try {
            // Tentar importação dinâmica do Mermaid
            const mermaidModule = await import('mermaid');
            const mermaid = mermaidModule.default;
            
            // Configurar Mermaid
            mermaid.initialize({
              startOnLoad: false,
              theme: 'default',
              securityLevel: 'loose',
              flowchart: {
                useMaxWidth: true,
                htmlLabels: true
              }
            });

            // Renderizar o diagrama
            const graphDefinition = content.trim();
            const id = `mermaid-${Date.now()}`;
            
            const { svg } = await mermaid.render(id, graphDefinition);
            if (diagramRef.current) {
              diagramRef.current.innerHTML = svg;
            }
          } catch (mermaidError) {
            console.error('Erro ao usar Mermaid:', mermaidError);
            
            // Fallback: mostrar código formatado com aviso
            if (diagramRef.current) {
              diagramRef.current.innerHTML = `
                <div style="background: #FFF7ED; border: 1px solid #FDBA74; border-radius: 8px; padding: 16px; margin-bottom: 16px;">
                  <div style="color: #C2410C; font-weight: bold;">
                    ⚠️ Mermaid temporariamente indisponível
                  </div>
                  <div style="color: #92400E; font-size: 14px; margin-top: 8px;">
                    O diagrama será exibido como código fonte. Recarregue a página para tentar novamente.
                  </div>
                </div>
                <pre style="background: #F7FAFC; padding: 16px; border-radius: 8px; overflow-x: auto; font-size: 14px; font-family: 'Monaco', 'Menlo', monospace; white-space: pre-wrap; border: 1px solid #E2E8F0;">${content}</pre>
              `;
            }
          }
        }
      } catch (err) {
        console.error('Erro geral no MermaidViewer:', err);
        setError('Erro ao carregar o visualizador');
      } finally {
        setIsLoading(false);
      }
    };

    renderDiagram();
  }, [content]);

  return (
    <BaseViewer>
      <Box maxW="6xl" mx="auto">
        {fileName && (
          <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
            <Text fontSize="sm" color="gray.500" mt={1}>Diagrama Mermaid</Text>
          </Box>
        )}

        {isLoading && (
          <Box textAlign="center" py={8}>
            <Spinner size="lg" color="blue.500" />
            <Text ml={2} color="gray.600" mt={2}>Carregando diagrama...</Text>
          </Box>
        )}

        {error && (
          <Alert status="error" mb={4}>
            <AlertIcon />
            <strong>Erro:</strong> {error}
          </Alert>
        )}

        <Box 
          ref={diagramRef}
          display="flex" 
          justifyContent="center" 
          alignItems="center" 
          minH="300px" 
          bg="white" 
          border="1px solid" 
          borderColor="gray.200" 
          borderRadius="lg"
        />

        {/* Mostrar código fonte em uma seção colapsável */}
        <Box mt={6} bg="gray.50" borderRadius="lg">
          <details>
            <summary style={{ 
              cursor: 'pointer', 
              padding: '16px', 
              fontWeight: 500, 
              color: '#4A5568',
              borderRadius: '8px'
            }}>
              Ver código fonte
            </summary>
            <Box p={4} pt={0}>
              <Box as="pre" bg="white" border="1px solid" borderColor="gray.200" borderRadius="md" p={3} fontSize="sm" fontFamily="mono" overflowX="auto">
                {content}
              </Box>
            </Box>
          </details>
        </Box>
      </Box>
    </BaseViewer>
  );
};