import React, { useEffect, useRef, useState } from 'react';
import { Box, Text, Heading, Spinner, Alert, AlertIcon, Button, HStack, IconButton, Tooltip } from '@chakra-ui/react';
import { AddIcon, MinusIcon } from '@chakra-ui/icons';
import { BaseViewer } from '../common/BaseViewer';

interface MermaidViewerProps {
  content: string;
  fileName?: string;
}

export const MermaidViewer: React.FC<MermaidViewerProps> = ({ content, fileName }) => {
  const diagramRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleZoomIn = () => {
    setScale(prev => Math.min(prev * 1.2, 3));
  };

  const handleZoomOut = () => {
    setScale(prev => Math.max(prev / 1.2, 0.3));
  };

  const handleResetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale(prev => Math.max(0.3, Math.min(3, prev * delta)));
  };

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

        {/* Controles de Zoom */}
        <Box mb={4}>
          <HStack spacing={2}>
            <Tooltip label="Zoom In">
              <IconButton
                aria-label="Zoom in"
                icon={<AddIcon />}
                onClick={handleZoomIn}
                size="sm"
                variant="outline"
              />
            </Tooltip>
            <Tooltip label="Zoom Out">
              <IconButton
                aria-label="Zoom out"
                icon={<MinusIcon />}
                onClick={handleZoomOut}
                size="sm"
                variant="outline"
              />
            </Tooltip>
            <Button onClick={handleResetZoom} size="sm" variant="outline">
              Resetar
            </Button>
            <Text fontSize="sm" color="gray.600">
              {Math.round(scale * 100)}%
            </Text>
            <Text fontSize="sm" color="gray.500">
              Arraste para mover • Scroll para zoom
            </Text>
          </HStack>
        </Box>

        <Box 
          ref={containerRef}
          position="relative"
          minH="300px" 
          bg="white" 
          border="1px solid" 
          borderColor="gray.200" 
          borderRadius="lg"
          overflow="hidden"
          cursor={isDragging ? 'grabbing' : 'grab'}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <Box 
            ref={diagramRef}
            display="flex" 
            justifyContent="center" 
            alignItems="center" 
            minH="300px"
            transform={`translate(${position.x}px, ${position.y}px) scale(${scale})`}
            transformOrigin="center"
            transition={isDragging ? 'none' : 'transform 0.1s ease-out'}
          />
        </Box>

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