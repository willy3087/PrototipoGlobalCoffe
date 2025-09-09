import React, { useState, useEffect } from "react";
import {
  Box,
  Flex,
  VStack,
  Text,
  Button,
  useColorModeValue,
  Icon,
  Badge,
  Spinner,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";
import { FaDesktop, FaFolder, FaFolderOpen } from "react-icons/fa";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import { useThemeContext } from "../contexts/ThemeContext";
// @ts-ignore
import wireframesData from "../data/wireframesData.json";

interface WireframeItem {
  name: string;
  path: string;
  category: string;
  description: string;
}

const Wireframes: React.FC = () => {
  const [wireframes, setWireframes] = useState<WireframeItem[]>([]);
  const [selectedWireframe, setSelectedWireframe] = useState<WireframeItem | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(["Páginas Principais", "Módulo do Produtor"])
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { currentTheme } = useThemeContext();

  useEffect(() => {
    try {
      // Garante que o JSON é um array válido
      if (Array.isArray(wireframesData) && wireframesData.length > 0) {
        setWireframes(wireframesData);
        setSelectedWireframe(wireframesData[0]);
      } else {
        setError("Nenhum wireframe encontrado");
      }
    } catch (err) {
      setError("Erro ao carregar dados dos wireframes");
    } finally {
      setLoading(false);
    }
  }, []);

  const sidebarBg = useColorModeValue("white", "gray.800");
  const sidebarBorder = useColorModeValue("gray.200", "gray.700");
  const itemHoverBg = useColorModeValue("gray.50", "gray.700");
  const selectedBg = useColorModeValue("blue.50", "blue.900");
  const selectedColor = useColorModeValue("blue.600", "blue.200");

  const categories = Array.from(new Set(wireframes.map((w) => w.category)));

  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  const handleWireframeSelect = (wireframe: WireframeItem) => {
    setSelectedWireframe(wireframe);
  };

  if (loading) {
    return (
      <Layout>
        <PageHeader
          title="Wireframes"
          subtitle="Carregando wireframes..."
          icon={FaDesktop}
        />
        <Flex justify="center" align="center" h="200px">
          <Spinner size="xl" color={currentTheme.colors.primary} />
        </Flex>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <PageHeader
          title="Wireframes"
          subtitle="Erro ao carregar wireframes"
          icon={FaDesktop}
        />
        <Alert status="error" mx={4}>
          <AlertIcon />
          {error}
        </Alert>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box mb={0} pb={0}>
        <PageHeader
          title="Wireframes"
          subtitle="Visualização dos protótipos e esboços da plataforma Global Coffee"
          icon={FaDesktop}
        />
      </Box>
      
      <Flex h="calc(100vh - 140px)" gap={0}>
        {/* Sidebar */}
        <Box
          w="350px"
          bg={sidebarBg}
          borderRight="1px solid"
          borderColor={sidebarBorder}
          overflowY="auto"
          flexShrink={0}
        >
          <VStack spacing={0} align="stretch" p={0}>
            {categories.map((category) => {
              const isExpanded = expandedCategories.has(category);
              const categoryWireframes = wireframes.filter((w) => w.category === category);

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
                        {categoryWireframes.length}
                      </Badge>
                    }
                    onClick={() => toggleCategory(category)}
                    _hover={{ bg: itemHoverBg }}
                    borderBottom="1px solid"
                    borderColor={sidebarBorder}
                  >
                    <Text flex="1" textAlign="left">
                      {category}
                    </Text>
                  </Button>

                  {/* Category Items */}
                  {isExpanded && (
                    <VStack spacing={0} align="stretch">
                      {categoryWireframes.map((wireframe) => (
                        <Button
                          key={wireframe.path}
                          variant="ghost"
                          justifyContent="flex-start"
                          h="auto"
                          p={4}
                          pl={8}
                          borderRadius={0}
                          fontSize="sm"
                          fontWeight="normal"
                          bg={selectedWireframe?.path === wireframe.path ? selectedBg : "transparent"}
                          color={
                            selectedWireframe?.path === wireframe.path
                              ? selectedColor
                              : currentTheme.colors.text.secondary
                          }
                          onClick={() => handleWireframeSelect(wireframe)}
                          _hover={{
                            bg: selectedWireframe?.path === wireframe.path ? selectedBg : itemHoverBg,
                          }}
                          borderBottom="1px solid"
                          borderColor={sidebarBorder}
                        >
                          <VStack spacing={1} align="start" flex="1">
                            <Text fontWeight="medium">{wireframe.name}</Text>
                            <Text fontSize="xs" opacity={0.7} noOfLines={2}>
                              {wireframe.description}
                            </Text>
                            <Button
                              size="xs"
                              variant="link"
                              color="blue.500"
                              onClick={(e) => {
                                e.stopPropagation();
                                window.open(wireframe.path, "_blank");
                              }}
                              mt={1}
                            >
                              Abrir em nova aba
                            </Button>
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
          {selectedWireframe ? (
            <>
              {/* Wireframe Header - Compacto */}
              <Box
                bg="gray.100"
                p={2}
                borderBottom="1px solid"
                borderColor="gray.300"
                position="sticky"
                top={0}
                zIndex={10}
              >
                <Flex align="center" justify="space-between">
                  <Box>
                    <Text fontSize="sm" fontWeight="semibold" color={currentTheme.colors.text.primary}>
                      {selectedWireframe.name}
                    </Text>
                    <Text fontSize="xs" color="gray.500" fontFamily="mono">
                      {selectedWireframe.path}
                    </Text>
                  </Box>
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => window.open(selectedWireframe.path, "_blank")}
                  >
                    Nova Aba
                  </Button>
                </Flex>
              </Box>

              {/* Iframe Container - Expansivo */}
              <Box
                w="100%"
                h="calc(100vh - 180px)"
                bg="white"
                overflow="hidden"
              >
                <iframe
                  src={selectedWireframe.path}
                  title={`Wireframe: ${selectedWireframe.name}`}
                  width="100%"
                  height="100%"
                  style={{
                    border: "none",
                    display: "block",
                    width: "100%",
                    height: "100%",
                  }}
                  sandbox="allow-same-origin allow-scripts allow-forms"
                />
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
              <Icon as={FaDesktop} boxSize={12} mb={4} opacity={0.5} />
              <Text fontSize="lg" fontWeight="medium">
                Selecione um wireframe na barra lateral
              </Text>
              <Text fontSize="sm" opacity={0.7} mt={2}>
                Escolha uma opção da lista à esquerda para visualizar
              </Text>
            </Flex>
          )}
        </Box>
      </Flex>
    </Layout>
  );
};

export default Wireframes;