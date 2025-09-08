import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  VStack,
  HStack,
  Text,
  Card,
  CardBody,
  SimpleGrid,
  Icon,
  Link,
  useColorModeValue
} from '@chakra-ui/react';
import {
  FaSearch,
  FaFileCsv,
  FaFilePdf,
  FaFileWord,
  FaFileExcel,
  FaFilePowerpoint,
  FaFileImage,
  FaFileVideo,
  FaFileAudio,
  FaFile
} from 'react-icons/fa';
import { useThemeContext } from '../contexts/ThemeContext';
import { documents } from '../data/documentsData';
function getFileIcon(fileType: string) {
  const iconProps = { size: "18px" };
  switch (fileType.toLowerCase()) {
    case 'pdf':
      return <Icon as={FaFilePdf} color="red.500" {...iconProps} />;
    case 'docx':
    case 'doc':
      return <Icon as={FaFileWord} color="blue.600" {...iconProps} />;
    case 'xlsx':
    case 'xls':
      return <Icon as={FaFileExcel} color="green.600" {...iconProps} />;
    case 'pptx':
    case 'ppt':
      return <Icon as={FaFilePowerpoint} color="orange.500" {...iconProps} />;
    case 'md':
      return <Icon as={FaFileCsv} color="gray.600" {...iconProps} />;
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
      return <Icon as={FaFileImage} color="purple.500" {...iconProps} />;
    case 'mp4':
    case 'avi':
    case 'mov':
      return <Icon as={FaFileVideo} color="red.400" {...iconProps} />;
    case 'mp3':
    case 'wav':
      return <Icon as={FaFileAudio} color="green.400" {...iconProps} />;
    default:
      return <Icon as={FaFile} color="gray.500" {...iconProps} />;
  }
}

const DocumentSearch: React.FC = () => {
  const { currentTheme } = useThemeContext();
  const [searchTerm, setSearchTerm] = useState('');

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const filteredDocuments = useMemo(() => {
    if (!searchTerm) return documents;
    return documents.filter(doc =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <Box bg={currentTheme.colors.background.secondary} minH="100vh" py={6}>
      <Container maxW="7xl">
        <VStack spacing={6} align="stretch">
          <Box textAlign="center">
            <Heading as="h1" size="xl" color={currentTheme.colors.text.primary} mb={2}>
              Buscar Documentos
            </Heading>
            <Text fontSize="lg" color={currentTheme.colors.text.secondary} maxW="2xl" mx="auto">
              Explore toda a documentação do projeto Global Coffee organizada por categorias
            </Text>
          </Box>
          <Box maxW="2xl" mx="auto" w="full">
            <InputGroup size="lg">
              <InputLeftElement pointerEvents="none">
                <Icon as={FaSearch} color="gray.400" />
              </InputLeftElement>
              <Input
                placeholder="Buscar por nome, categoria ou descrição..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                bg={bgColor}
                borderColor={borderColor}
                _focus={{
                  borderColor: currentTheme.colors.primary,
                  boxShadow: `0 0 0 1px ${currentTheme.colors.primary}`
                }}
              />
            </InputGroup>
          </Box>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            {filteredDocuments.map((doc, idx) => (
              <Card key={idx} bg={bgColor} borderColor={borderColor} _hover={{
                boxShadow: "lg",
                borderColor: currentTheme.colors.primary
              }}>
                <CardBody>
                  <HStack spacing={4} align="flex-start">
                    {getFileIcon(doc.fileType)}
                    <Box>
                      <Text fontWeight="bold" fontSize="lg" color={currentTheme.colors.text.primary}>
                        {doc.name}
                      </Text>
                      <Text fontSize="sm" color={currentTheme.colors.text.secondary}>
                        {doc.category}
                      </Text>
                      <Text fontSize="sm" mt={2} color={currentTheme.colors.text.secondary}>
                        {doc.description}
                      </Text>
                      <Link
                        href={`/doc/${encodeURIComponent(doc.path)}`}
                        color={currentTheme.colors.primary}
                        fontSize="sm"
                        mt={2}
                        isExternal
                      >
                        Abrir documento
                      </Link>
                    </Box>
                  </HStack>
                </CardBody>
              </Card>
            ))}
            {filteredDocuments.length === 0 && (
              <Text color="gray.500" textAlign="center" gridColumn="1/-1">
                Nenhum documento encontrado.
              </Text>
            )}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
};

export default DocumentSearch;