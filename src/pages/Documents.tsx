import React, { useState } from "react";
import {
  Box,
  Flex,
  VStack,
  Text,
  Button,
  Input,
  InputGroup,
  InputLeftElement,
  useColorModeValue,
  Icon,
  Badge,
  Spinner,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";
import { 
  FaFile, 
  FaFolder, 
  FaFolderOpen, 
  FaSearch, 
  FaDownload,
  FaMarkdown,
  FaFileWord,
  FaFilePdf,
  FaSitemap,
  FaCode,
  FaImage,
  FaHtml5,
  FaFileAlt,
  FaFileArchive,
  FaFilePowerpoint,
} from "react-icons/fa";

import PageHeader from "../components/PageHeader";
import { useThemeContext } from "../contexts/ThemeContext";
import { documents, Document } from "../data/documentsData";
import {
  MarkdownViewer,
  DocxViewer,
  MermaidViewer,
  PdfViewer,
  JsonViewer,
  SvgViewer,
  HtmlViewer,
  TextViewer
} from "../components/viewers";

const Documents: React.FC = () => {
  const [allDocuments] = useState<Document[]>(documents);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(["01. Pesquisas de Mercado - Análises Técnicas", "02. Personas e UX - Produtores"])
  );
  const [documentContent, setDocumentContent] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { currentTheme } = useThemeContext();

  // Cores do tema
  const sidebarBg = useColorModeValue("white", "gray.800");
  const sidebarBorder = useColorModeValue("gray.200", "gray.700");
  const itemHoverBg = useColorModeValue("gray.50", "gray.700");
  const selectedBg = useColorModeValue("blue.50", "blue.900");
  const selectedColor = useColorModeValue("blue.600", "blue.200");

  // Filtrar documentos baseado na busca
  const filteredDocuments = allDocuments.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.fileType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Obter categorias dos documentos filtrados
  const categories = Array.from(
    new Set(filteredDocuments.map((doc) => doc.category))
  ).sort();

  // Toggle categoria expandida/contraída
  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  // Carregar conteúdo do documento
  const loadDocumentContent = async (document: Document) => {
    setLoading(true);
    setError(null);

    try {
      // Construir caminho do arquivo
      const filePath = document.path.startsWith('/') 
        ? document.path 
        : `/doc/${document.path}`;
      
      const response = await fetch(filePath);
      
      if (!response.ok) {
        throw new Error(`Erro ao carregar documento: ${response.status}`);
      }

      const content = await response.text();
      setDocumentContent(content);
    } catch (err) {
      console.error('Erro ao carregar documento:', err);
      setError(`Erro ao carregar o documento: ${err instanceof Error ? err.message : 'Erro desconhecido'}`);
      setDocumentContent("");
    } finally {
      setLoading(false);
    }
  };

  // Selecionar documento
  const handleDocumentSelect = (document: Document) => {
    setSelectedDocument(document);
    loadDocumentContent(document);
  };

  // Obter ícone baseado no tipo de arquivo
  const getFileTypeIcon = (fileType: string) => {
    switch (fileType) {
      case 'md': return <Icon as={FaMarkdown} fontSize="16px" color="#4CAF50" />;
      case 'docx': return <Icon as={FaFileWord} fontSize="16px" color="#2196F3" />;
      case 'pdf': return <Icon as={FaFilePdf} fontSize="16px" color="#F44336" />;
      case 'mmd': return <Icon as={FaSitemap} fontSize="16px" color="#9C27B0" />;
      case 'json': return <Icon as={FaCode} fontSize="16px" color="#FF9800" />;
      case 'svg': return <Icon as={FaImage} fontSize="16px" color="#E91E63" />;
      case 'html': return <Icon as={FaHtml5} fontSize="16px" color="#607D8B" />;
      case 'txt': return <Icon as={FaFileAlt} fontSize="16px" color="#795548" />;
      case 'zip': return <Icon as={FaFileArchive} fontSize="16px" color="#9E9E9E" />;
      case 'pptx': return <Icon as={FaFilePowerpoint} fontSize="16px" color="#FF5722" />;
      case 'drawio': return <Icon as={FaSitemap} fontSize="16px" color="#3F51B5" />;
      default: return <Icon as={FaFile} fontSize="16px" color="#757575" />;
    }
  };

  // Renderizar visualizador baseado no tipo de arquivo
  const renderDocumentViewer = () => {
    if (!selectedDocument) return null;

    if (loading) {
      return (
        <Flex justify="center" align="center" h="400px" direction="column">
          <Spinner size="xl" color={currentTheme.colors.primary} />
          <Text mt={4} color={currentTheme.colors.text.secondary}>
            Carregando documento...
          </Text>
        </Flex>
      );
    }

    if (error) {
      return (
        <Alert status="error" m={4}>
          <AlertIcon />
          <Box>
            <Text fontWeight="semibold">Erro ao carregar documento</Text>
            <Text fontSize="sm" mt={1}>{error}</Text>
            <Button 
              size="sm" 
              mt={2} 
              onClick={() => loadDocumentContent(selectedDocument)}
            >
              Tentar novamente
            </Button>
          </Box>
        </Alert>
      );
    }

    // Renderizar visualizador baseado no tipo de arquivo
    switch (selectedDocument.fileType) {
      case 'md':
        return <MarkdownViewer content={documentContent} fileName={selectedDocument.name} />;
      
      case 'docx':
        return <DocxViewer content={documentContent} fileName={selectedDocument.name} filePath={`/doc/${selectedDocument.path}`} />;
      
      case 'mmd':
        return <MermaidViewer content={documentContent} fileName={selectedDocument.name} />;
      
      case 'pdf':
        return <PdfViewer filePath={selectedDocument.path} fileName={selectedDocument.name} />;
      
      case 'json':
        return <JsonViewer content={documentContent} fileName={selectedDocument.name} />;
      
      case 'svg':
        return <SvgViewer filePath={selectedDocument.path} fileName={selectedDocument.name} />;
      
      case 'html':
        return <HtmlViewer filePath={selectedDocument.path} fileName={selectedDocument.name} />;
      
      case 'txt':
        return <TextViewer content={documentContent} fileName={selectedDocument.name} />;
      
      // Tipos ainda não implementados - fallback informativo
      case 'zip':
      case 'pptx':
      case 'drawio':
        return (
          <Alert status="info" m={4}>
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Visualizador em desenvolvimento</Text>
              <Text fontSize="sm" mt={1}>
                O visualizador para arquivos .{selectedDocument.fileType} ainda está sendo implementado.
              </Text>
              <Button
                size="sm"
                mt={2}
                leftIcon={<FaDownload />}
                onClick={() => window.open(`/doc/${selectedDocument.path}`, '_blank')}
              >
                Baixar arquivo
              </Button>
            </Box>
          </Alert>
        );
      
      default:
        return (
          <Alert status="warning" m={4}>
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Tipo de arquivo não suportado</Text>
              <Text fontSize="sm" mt={1}>
                Não há visualizador disponível para arquivos .{selectedDocument.fileType}
              </Text>
            </Box>
          </Alert>
        );
    }
  };

  return (
    <Box>
      <PageHeader
        title="Documentos"
        subtitle="Sistema de visualização de documentos técnicos do projeto Global Coffee"
        icon={FaFile}
      />
      <Flex h="calc(100vh - 140px)" gap={0} mt={-8}>
        {/* Sidebar */}
        <Box
          w="400px"
          bg={sidebarBg}
          borderRight="1px solid"
          borderColor={sidebarBorder}
          overflowY="auto"
          flexShrink={0}
        >
          {/* Search Bar */}
          <Box p={4} borderBottom="1px solid" borderColor={sidebarBorder}>
            <InputGroup size="sm">
              <InputLeftElement pointerEvents="none">
                <Icon as={FaSearch} color="gray.400" />
              </InputLeftElement>
              <Input
                placeholder="Buscar documentos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                bg={useColorModeValue("white", "gray.700")}
              />
            </InputGroup>
            {filteredDocuments.length > 0 && (
              <Text fontSize="xs" color="gray.500" mt={2}>
                {filteredDocuments.length} documento(s) encontrado(s)
              </Text>
            )}
          </Box>

          <VStack spacing={0} align="stretch" p={0}>
            {categories.map((category) => {
              const isExpanded = expandedCategories.has(category);
              const categoryDocuments = filteredDocuments.filter((doc) => doc.category === category);

              return (
                <Box key={category}>
                  {/* Category Header */}
                  <Button
                    variant="ghost"
                    justifyContent="flex-start"
                    h="auto"
                    p={4}
                    borderRadius={0}
                    fontWeight="semibold"
                    fontSize="sm"
                    color={currentTheme.colors.text.primary}
                    leftIcon={<Icon as={isExpanded ? FaFolderOpen : FaFolder} />}
                    rightIcon={
                      <Badge size="sm" colorScheme="gray">
                        {categoryDocuments.length}
                      </Badge>
                    }
                    onClick={() => toggleCategory(category)}
                    _hover={{ bg: itemHoverBg }}
                    borderBottom="1px solid"
                    borderColor={sidebarBorder}
                  >
                    <Text flex="1" textAlign="left" noOfLines={2}>
                      {category}
                    </Text>
                  </Button>

                  {/* Category Items */}
                  {isExpanded && (
                    <VStack spacing={0} align="stretch">
                      {categoryDocuments.map((document) => (
                        <Button
                          key={`${document.path}-${document.name}`}
                          variant="ghost"
                          justifyContent="flex-start"
                          h="auto"
                          p={4}
                          pl={8}
                          borderRadius={0}
                          fontSize="sm"
                          fontWeight="normal"
                          bg={selectedDocument?.path === document.path ? selectedBg : "transparent"}
                          color={
                            selectedDocument?.path === document.path
                              ? selectedColor
                              : currentTheme.colors.text.secondary
                          }
                          onClick={() => handleDocumentSelect(document)}
                          _hover={{
                            bg: selectedDocument?.path === document.path ? selectedBg : itemHoverBg,
                          }}
                          borderBottom="1px solid"
                          borderColor={sidebarBorder}
                        >
                          <VStack spacing={1} align="start" flex="1">
                            <Flex align="center" w="100%">
                              <Text mr={2}>{getFileTypeIcon(document.fileType)}</Text>
                              <Text fontWeight="medium" flex="1" noOfLines={1}>
                                {document.name}
                              </Text>
                              <Badge size="xs" colorScheme="blue" ml={2}>
                                {document.fileType.toUpperCase()}
                              </Badge>
                            </Flex>
                            <Text fontSize="xs" opacity={0.7} noOfLines={2}>
                              {document.description}
                            </Text>
                          </VStack>
                        </Button>
                      ))}
                    </VStack>
                  )}
                </Box>
              );
            })}
          </VStack>
        </Box>

        {/* Main Content Area */}
        <Box flex="1" bg="white" position="relative" h="100%">
          {selectedDocument ? (
            <>
              {/* Document Header */}
              <Box
                bg="gray.100"
                p={3}
                borderBottom="1px solid"
                borderColor="gray.300"
                position="sticky"
                top={0}
                zIndex={10}
              >
                <Flex align="center" justify="space-between">
                  <Box>
                    <Flex align="center">
                      <Text mr={2}>{getFileTypeIcon(selectedDocument.fileType)}</Text>
                      <Text fontSize="md" fontWeight="semibold" color={currentTheme.colors.text.primary}>
                        {selectedDocument.name}
                      </Text>
                      <Badge ml={2} colorScheme="blue">
                        {selectedDocument.fileType.toUpperCase()}
                      </Badge>
                    </Flex>
                    <Text fontSize="xs" color="gray.500" mt={1}>
                      {selectedDocument.category}
                    </Text>
                    <Text fontSize="xs" color="gray.500" fontFamily="mono">
                      {selectedDocument.path}
                    </Text>
                  </Box>
                  <Button
                    size="sm"
                    variant="outline"
                    leftIcon={<FaDownload />}
                    onClick={() => window.open(`/doc/${selectedDocument.path}`, '_blank')}
                  >
                    Download
                  </Button>
                </Flex>
              </Box>

              {/* Document Viewer */}
              <Box
                w="100%"
                h="calc(100vh - 220px)"
                bg="white"
                overflow="auto"
              >
                {renderDocumentViewer()}
              </Box>
            </>
          ) : (
            <Flex
              align="center"
              justify="center"
              h="100%"
              direction="column"
              color={currentTheme.colors.text.secondary}
            >
              <Icon as={FaFile} boxSize={12} mb={4} opacity={0.5} />
              <Text fontSize="lg" fontWeight="medium">
                Selecione um documento na barra lateral
              </Text>
              <Text fontSize="sm" opacity={0.7} mt={2} textAlign="center" px={8}>
                Escolha um documento da lista à esquerda para visualizar seu conteúdo.
                Use a barra de busca para encontrar documentos específicos.
              </Text>
            </Flex>
          )}
        </Box>
      </Flex>
    </Box>
  );
};

export default Documents;