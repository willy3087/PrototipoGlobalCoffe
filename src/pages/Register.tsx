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

const Register: React.FC = () => {
  const { currentTheme } = useThemeContext();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      if (!fullName || !email || !password || !confirmPassword) {
        toast({
          title: 'Erro no cadastro',
          description: 'Por favor, preencha todos os campos.',
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
        setIsLoading(false);
        return;
      }

      if (password !== confirmPassword) {
        toast({
          title: 'Erro no cadastro',
          description: 'As senhas não coincidem.',
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
        setIsLoading(false);
        return;
      }

      toast({
        title: 'Cadastro realizado com sucesso!',
        description: 'Bem-vindo ao GlobalCoffee!',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Box maxW="400px" mx="auto" py={10}>
      <VStack spacing={8}>
        <Box textAlign="center">
          <Heading as="h1" size="xl" mb={2} color={currentTheme.colors.text.primary}>
            Criar Conta no GlobalCoffee
          </Heading>
          <Text color={currentTheme.colors.text.secondary}>
            Cadastre-se para gerenciar sua produção de café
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
                <FormLabel>Nome Completo</FormLabel>
                <Input
                  type="text"
                  placeholder="Seu nome completo"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Email</FormLabel>
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Senha</FormLabel>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Confirmar Senha</FormLabel>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </FormControl>

              <Button
                type="submit"
                bg={currentTheme.colors.primary}
                color="white"
                _hover={{ bg: currentTheme.colors.secondary }}
                w="full"
                isLoading={isLoading}
                loadingText="Cadastrando..."
              >
                Cadastrar
              </Button>
            </VStack>
          </form>

          <VStack spacing={3} mt={6}>
            <Link 
              color={currentTheme.colors.primary} 
              fontSize="sm"
              onClick={() => navigate('/forgot-password')}
            >
              Esqueceu sua senha?
            </Link>
            <Text fontSize="sm" color={currentTheme.colors.text.secondary}>
              Já tem uma conta?{' '}
              <Link 
                color={currentTheme.colors.primary}
                onClick={() => navigate('/login')}
              >
                Faça login
              </Link>
            </Text>
          </VStack>
        </Box>
      </VStack>
    </Box>
  );
};

export default Register;