import React, { useState } from 'react';
import {
  Box,
  VStack,
  Heading,
  Input,
  Button,
  FormControl,
  FormLabel,
  Text,
  Link,
  useToast
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useThemeContext } from '../contexts/ThemeContext';

const ForgotPassword: React.FC = () => {
  const { currentTheme } = useThemeContext();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validação mocada simples
    setTimeout(() => {
      if (!email) {
        toast({
          title: 'Erro',
          description: 'Por favor, digite seu email.',
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
        setIsLoading(false);
        return;
      }

      // Validação básica de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        toast({
          title: 'Erro',
          description: 'Por favor, digite um email válido.',
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
        setIsLoading(false);
        return;
      }

      // Simula envio de instruções
      toast({
        title: 'Instruções enviadas!',
        description: 'Verifique seu email para redefinir sua senha.',
        status: 'success',
        duration: 5000,
        isClosable: true,
      });
      setIsLoading(false);
      setEmail(''); // Limpa o campo após envio
    }, 1000);
  };

  return (
    <Box maxW="400px" mx="auto" py={10}>
      <VStack spacing={8}>
        <Box textAlign="center">
          <Heading as="h1" size="xl" mb={2} color={currentTheme.colors.text.primary}>
            Recuperar Senha
          </Heading>
          <Text color={currentTheme.colors.text.secondary}>
            Digite seu email para receber instruções de recuperação
          </Text>
        </Box>

        <Box
          w="full"
          p={8}
          borderRadius="16px"
          boxShadow="sm"
          bg={currentTheme.colors.background.primary}
        >
          <form onSubmit={handleSubmit}>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Email</FormLabel>
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </FormControl>

              <Button
                type="submit"
                bg={currentTheme.colors.primary}
                color="white"
                _hover={{ bg: currentTheme.colors.secondary }}
                w="full"
                isLoading={isLoading}
                loadingText="Enviando instruções..."
              >
                Enviar Instruções
              </Button>
            </VStack>
          </form>

          <VStack spacing={3} mt={6}>
            <Link 
              color={currentTheme.colors.primary} 
              fontSize="sm"
              onClick={() => navigate('/login')}
            >
              Voltar ao login
            </Link>
            <Text fontSize="sm" color={currentTheme.colors.text.secondary}>
              Não tem uma conta?{' '}
              <Link 
                color={currentTheme.colors.primary}
                onClick={() => navigate('/register')}
              >
                Criar conta
              </Link>
            </Text>
          </VStack>
        </Box>
      </VStack>
    </Box>
  );
};

export default ForgotPassword;