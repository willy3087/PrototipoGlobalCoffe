import React, { useEffect, useRef } from 'react';
import { Box, Text, Heading, Alert, AlertIcon, Spinner } from '@chakra-ui/react';
import ReactMarkdown from 'react-markdown';
import { BaseViewer } from '../common/BaseViewer';

interface MarkdownViewerProps {
  content: string;
  fileName?: string;
}

// Componente para renderizar diagramas Mermaid inline
const MermaidDiagram: React.FC<{ children: string }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    const renderDiagram = async () => {
      try {
        setLoading(true);
        setError(null);

        // Importar dinamicamente o Mermaid
        const mermaidModule = await import('mermaid');
        const mermaid = mermaidModule.default;
        
        // Configurar Mermaid com configurações mais robustas
        mermaid.initialize({
          startOnLoad: false,
          theme: 'default',
          securityLevel: 'loose',
          fontFamily: 'inherit',
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: 'linear'
          },
          sequence: {
            useMaxWidth: true
          },
          journey: {
            useMaxWidth: true
          },
          timeline: {
            useMaxWidth: true
          },
          gitGraph: {
            useMaxWidth: true
          },
          c4: {
            useMaxWidth: true
          }
        });

        if (ref.current && children.trim()) {
          const id = `mermaid-diagram-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
          
          // Limpar o conteúdo anterior
          ref.current.innerHTML = '';
          
          try {
            // Renderizar o diagrama
            const { svg } = await mermaid.render(id, children.trim());
            ref.current.innerHTML = svg;
          } catch (renderError) {
            // Se falhar, tentar com uma abordagem diferente
            console.warn('Primeira tentativa de render falhou:', renderError);
            
            // Tentar novamente com configuração mais simples
            mermaid.initialize({
              startOnLoad: false,
              theme: 'default',
              securityLevel: 'loose'
            });
            
            const { svg: svgRetry } = await mermaid.render(id + '-retry', children.trim());
            ref.current.innerHTML = svgRetry;
          }
        }
      } catch (err) {
        console.error('Erro ao renderizar Mermaid:', err);
        setError(`Aviso: Biblioteca Mermaid não encontrada. Mostrando código fonte.`);
        
        // Mostrar código fonte como fallback
        if (ref.current) {
          ref.current.innerHTML = `
            <div style="background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 16px;">
              <div style="color: #2b6cb0; font-weight: 600; margin-bottom: 8px; font-size: 14px; display: flex; align-items: center; gap: 8px;">
                <svg style="width: 16px; height: 16px; fill: #2b6cb0;" viewBox="0 0 24 24">
                  <path d="M22 21H2L4 19L6.5 16.5L8.5 17.5L11 15L13.5 17.5L16.5 14.5L19 17L22 21ZM3.5 19H20.5L19 17.5L16.5 20.5L13.5 17.5L11 20L8.5 17.5L6.5 20.5L3.5 19Z"/>
                </svg>
                Diagrama Mermaid (código fonte)
              </div>
              <pre style="margin: 0; font-family: Monaco, monospace; font-size: 13px; line-height: 1.4; color: #2d3748; white-space: pre-wrap;">${children}</pre>
            </div>
          `;
        }
      } finally {
        setLoading(false);
      }
    };

    if (children.trim()) {
      renderDiagram();
    } else {
      setLoading(false);
    }
  }, [children]);

  if (loading) {
    return (
      <Box textAlign="center" p={4} bg="gray.50" borderRadius="md" my={4}>
        <Spinner size="sm" mr={2} />
        <Text fontSize="sm" display="inline">Renderizando diagrama...</Text>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert status="warning" my={4} size="sm">
        <AlertIcon />
        <Box fontSize="sm">
          <Text fontWeight="semibold">{error}</Text>
        </Box>
      </Alert>
    );
  }

  return (
    <Box
      ref={ref}
      my={4}
      p={4}
      bg="white"
      border="1px"
      borderColor="gray.200"
      borderRadius="md"
      textAlign="center"
      overflow="auto"
      sx={{
        '& svg': {
          maxWidth: '100%',
          height: 'auto'
        }
      }}
    />
  );
};

export const MarkdownViewer: React.FC<MarkdownViewerProps> = ({ content, fileName }) => {
  // Verificar se o conteúdo está vazio
  if (!content || content.trim() === '') {
    return (
      <BaseViewer>
        <Box maxW="4xl" mx="auto">
          {fileName && (
            <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
              <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
              <Text fontSize="sm" color="gray.500" mt={1}>Documento Markdown</Text>
            </Box>
          )}
          
          <Alert status="warning">
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Documento vazio</Text>
              <Text fontSize="sm" mt={1}>
                Este arquivo não contém conteúdo ou pode estar corrompido.
              </Text>
            </Box>
          </Alert>
        </Box>
      </BaseViewer>
    );
  }

  return (
    <BaseViewer>
      <Box maxW="4xl" mx="auto">
        {fileName && (
          <Box mb={6} pb={4} borderBottom="1px solid" borderColor="gray.200">
            <Heading as="h1" size="xl" color="gray.900">{fileName}</Heading>
            <Text fontSize="sm" color="gray.500" mt={1}>Documento Markdown</Text>
          </Box>
        )}
        
        <Box
          sx={{
            // Estilos customizados para o ReactMarkdown
            '& h1': {
              fontSize: '2xl',
              fontWeight: 'bold',
              color: 'gray.900',
              mb: 4,
              mt: 8
            },
            '& h2': {
              fontSize: 'xl',
              fontWeight: 'bold',
              color: 'gray.800',
              mb: 3,
              mt: 6
            },
            '& h3': {
              fontSize: 'lg',
              fontWeight: 'semibold',
              color: 'gray.800',
              mb: 2,
              mt: 4
            },
            '& h4': {
              fontSize: 'md',
              fontWeight: 'semibold',
              color: 'gray.700',
              mb: 2,
              mt: 3
            },
            '& p': {
              mb: 3,
              color: 'gray.700',
              lineHeight: 'relaxed'
            },
            '& a': {
              color: 'blue.600',
              textDecoration: 'underline',
              _hover: {
                color: 'blue.800'
              }
            },
            '& code': {
              bg: 'gray.100',
              px: 1,
              borderRadius: 'sm',
              fontSize: 'sm',
              fontFamily: 'mono'
            },
            '& pre': {
              bg: 'gray.100',
              p: 3,
              borderRadius: 'md',
              overflowX: 'auto',
              fontSize: 'sm',
              fontFamily: 'mono',
              my: 2
            },
            '& ul, & ol': {
              ml: 4,
              mb: 3
            },
            '& li': {
              mb: 1
            },
            '& blockquote': {
              borderLeft: '4px solid',
              borderColor: 'blue.400',
              pl: 4,
              ml: 0,
              fontStyle: 'italic',
              color: 'gray.600',
              bg: 'blue.50',
              py: 2,
              my: 4
            },
            '& table': {
              width: 'full',
              borderCollapse: 'collapse',
              mb: 4,
              border: '1px solid',
              borderColor: 'gray.200'
            },
            '& th, & td': {
              border: '1px solid',
              borderColor: 'gray.200',
              p: 2,
              textAlign: 'left'
            },
            '& th': {
              bg: 'gray.50',
              fontWeight: 'semibold'
            },
            '& hr': {
              my: 6,
              borderColor: 'gray.300'
            }
          }}
        >
          <ReactMarkdown
            components={{
              // Renderizar blocos de código Mermaid como diagramas
              code(props: any) {
                const { className, children } = props;
                const match = /language-(\w+)/.exec(className || '');
                const language = match ? match[1] : '';
                const isInline = !className; // Blocos de código têm className, inline não tem
                
                // Se for um bloco de código Mermaid, renderizar como diagrama
                if (!isInline && language === 'mermaid') {
                  return <MermaidDiagram>{String(children).replace(/\n$/, '')}</MermaidDiagram>;
                }
                
                // Caso contrário, renderizar como código normal
                return (
                  <code className={className}>
                    {children}
                  </code>
                );
              },
              // Renderizar elementos <pre class="mermaid"> do HTML também
              pre(props: any) {
                const { className, children } = props;
                if (className && className.includes('mermaid')) {
                  const codeContent = typeof children === 'object' && children.props?.children
                    ? String(children.props.children)
                    : String(children);
                  return <MermaidDiagram>{codeContent.replace(/\n$/, '')}</MermaidDiagram>;
                }
                return <pre className={className}>{children}</pre>;
              }
            }}
          >
            {content}
          </ReactMarkdown>
        </Box>
      </Box>
    </BaseViewer>
  );
};