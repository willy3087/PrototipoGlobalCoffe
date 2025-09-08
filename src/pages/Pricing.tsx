import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  SimpleGrid,
  Card,
  CardBody,
  CardHeader,
  Button,
  List,
  ListItem,
  ListIcon,
  Badge,
  Icon,
  Switch,
  Grid,
  Avatar,
  AvatarGroup,
  Stat,
  StatNumber,
  StatLabel,
  useToast
} from '@chakra-ui/react';
import { 
  FaCheck, 
  FaTimes, 
  FaCrown, 
  FaRocket, 
  FaShieldAlt, 
  FaStar, 
  FaUsers, 
  FaLeaf,
  FaQuoteLeft,
  FaArrowRight,
  FaArrowUp
} from 'react-icons/fa';
import { useThemeContext } from '../contexts/ThemeContext';
import { CreditCard } from 'react-feather';

const Pricing: React.FC = () => {
  const { currentTheme } = useThemeContext();
  const toast = useToast();
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      subtitle: 'Perfeito para pequenos produtores',
      price: isAnnual ? 79 : 99,
      originalPrice: isAnnual ? 99 : null,
      period: isAnnual ? '/mês (anual)' : '/mês',
      savings: isAnnual ? 'Economize 20%' : null,
      description: 'Ideal para propriedades de até 30 hectares',
      features: [
        'Monitoramento climático básico',
        'Dashboard intuitivo',
        'Alertas de preço (2x/dia)',
        'Relatórios mensais',
        'Suporte por WhatsApp',
        'Até 30 hectares',
        'Mobile App incluído'
      ],
      notIncluded: [
        'Análise de mercado avançada',
        'Hedge e proteção',
        'API integrations'
      ],
      cta: 'Começar Grátis',
      popular: false,
      color: 'blue',
      icon: FaLeaf
    },
    {
      id: 'professional',
      name: 'Professional',
      subtitle: 'Mais popular entre cooperativas',
      price: isAnnual ? 199 : 249,
      originalPrice: isAnnual ? 249 : null,
      period: isAnnual ? '/mês (anual)' : '/mês',
      savings: isAnnual ? 'Economize 20%' : null,
      description: 'Solução completa para médios produtores',
      features: [
        'Tudo do plano Starter',
        'Monitoramento climático avançado',
        'Análise de mercado em tempo real',
        'Alertas personalizados ilimitados',
        'Relatórios semanais + dashboard avançado',
        'Suporte prioritário (WhatsApp + telefone)',
        'Até 200 hectares',
        'Ferramentas de hedge básicas',
        'Comparativos regionais',
        'Histórico de 5 anos'
      ],
      notIncluded: [
        'Consultoria especializada',
        'API completa'
      ],
      cta: 'Teste Grátis por 14 dias',
      popular: true,
      color: 'green',
      icon: FaRocket
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      subtitle: 'Para grandes produtores e cooperativas',
      price: isAnnual ? 399 : 499,
      originalPrice: isAnnual ? 499 : null,
      period: isAnnual ? '/mês (anual)' : '/mês',
      savings: isAnnual ? 'Economize 20%' : null,
      description: 'Tudo que você precisa para escalar seus negócios',
      features: [
        'Tudo do plano Professional',
        'Hectares ilimitados',
        'Dashboard 100% customizável',
        'Relatórios em tempo real',
        'Suporte dedicado 24/7',
        'API completa + webhooks',
        'Ferramentas avançadas de hedge',
        'Consultoria mensal (2h)',
        'Treinamento da equipe',
        'Multi-usuários ilimitados',
        'White-label disponível'
      ],
      notIncluded: [],
      cta: 'Falar com Especialista',
      popular: false,
      color: 'purple',
      icon: FaCrown
    }
  ];

  const testimonials = [
    {
      name: 'Carlos Silva',
      role: 'Fazenda São José - 450 hectares',
      avatar: '/api/placeholder/60/60',
      text: 'Aumentei minha margem em 15% no primeiro ano usando os alertas de preço e análises de mercado do GlobalCoffe.',
      rating: 5
    },
    {
      name: 'Maria Santos',
      role: 'Cooperativa Regional - 2.500 produtores',
      avatar: '/api/placeholder/60/60',
      text: 'A plataforma nos ajudou a orientar melhor nossos cooperados. ROI de 300% no primeiro ano.',
      rating: 5
    },
    {
      name: 'João Pedro',
      role: 'Fazenda Vista Alegre - 120 hectares',
      avatar: '/api/placeholder/60/60',
      text: 'O hedge automático me salvou da crise de preços. Recomendo para todos os produtores sérios.',
      rating: 5
    }
  ];

  const stats = [
    { label: 'Produtores Ativos', value: '12.500+', icon: FaUsers },
    { label: 'Hectares Monitorados', value: '2.8M+', icon: FaLeaf },
    { label: 'Economia Média', value: 'R$ 45k/ano', icon: FaArrowUp },
    { label: 'Uptime Garantido', value: '99.9%', icon: FaShieldAlt }
  ];

  const faq = [
    {
      question: 'Posso cancelar a qualquer momento?',
      answer: 'Sim! Você pode cancelar sua assinatura a qualquer momento sem taxas adicionais. Seu acesso continua até o final do período pago.'
    },
    {
      question: 'Existe período de teste gratuito?',
      answer: 'Sim! Oferecemos 14 dias grátis para você testar todas as funcionalidades sem compromisso.'
    },
    {
      question: 'Como funciona o suporte?',
      answer: 'Temos suporte via WhatsApp, telefone e email. Clientes Enterprise têm suporte dedicado 24/7.'
    },
    {
      question: 'Os dados são seguros?',
      answer: 'Absolutamente! Usamos criptografia bancária e seus dados nunca são compartilhados sem autorização.'
    }
  ];

  const handlePlanSelect = (planId: string) => {
    toast({
      title: 'Redirecionando...',
      description: `Você será redirecionado para assinar o plano ${plans.find(p => p.id === planId)?.name}`,
      status: 'info',
      duration: 2000,
      isClosable: true,
    });
    
    // Aqui você redirecionaria para o checkout
    console.log('Selected plan:', planId);
  };

  return (
    <Box bg={currentTheme.colors.background.secondary} minH="100vh">
      <PageHeader 
        title="Planos e Preços" 
        subtitle="Escolha o plano ideal para potencializar sua produção de café"
        icon={CreditCard}
      />
      
      <Container maxW="container.xl" py={8}>
        {/* Hero Section */}
        <VStack spacing={8} textAlign="center" mb={12}>
          <VStack spacing={4}>
            <Heading size="xl" color={currentTheme.colors.text.primary}>
              Transforme sua fazenda de café em um <Text as="span" color={currentTheme.colors.primary}>negócio inteligente</Text>
            </Heading>
            <Text fontSize="lg" color={currentTheme.colors.text.secondary} maxW="2xl">
              Junte-se a mais de 12.500 produtores que já aumentaram sua rentabilidade usando nossa plataforma de inteligência para o agronegócio cafeeiro.
            </Text>
          </VStack>

          {/* Social Proof */}
          <HStack spacing={8} wrap="wrap" justify="center">
            <HStack>
              <AvatarGroup size="sm" max={4}>
                <Avatar src="/api/placeholder/40/40" />
                <Avatar src="/api/placeholder/40/40" />
                <Avatar src="/api/placeholder/40/40" />
                <Avatar src="/api/placeholder/40/40" />
                <Avatar src="/api/placeholder/40/40" />
              </AvatarGroup>
              <VStack align="start" spacing={0}>
                <Text fontWeight="bold" fontSize="sm">12.500+ produtores</Text>
                <HStack spacing={1}>
                  {[1,2,3,4,5].map(i => (
                    <Icon key={i} as={FaStar} color="yellow.400" boxSize={3} />
                  ))}
                  <Text fontSize="xs" color={currentTheme.colors.text.secondary}>4.9/5</Text>
                </HStack>
              </VStack>
            </HStack>
          </HStack>

          {/* Stats */}
          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={8} w="full">
            {stats.map((stat, index) => (
              <Card key={index} bg="white" textAlign="center" py={6}>
                <CardBody>
                  <VStack spacing={3}>
                    <Icon as={stat.icon} boxSize={8} color={currentTheme.colors.primary} />
                    <Stat>
                      <StatNumber fontSize="2xl" color={currentTheme.colors.text.primary}>
                        {stat.value}
                      </StatNumber>
                      <StatLabel fontSize="sm" color={currentTheme.colors.text.secondary}>
                        {stat.label}
                      </StatLabel>
                    </Stat>
                  </VStack>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>

          {/* Pricing Toggle */}
          <Card bg="white" p={1}>
            <HStack spacing={4}>
              <Text fontWeight={!isAnnual ? "bold" : "normal"} color={!isAnnual ? currentTheme.colors.primary : currentTheme.colors.text.secondary}>
                Mensal
              </Text>
              <Switch 
                size="lg" 
                isChecked={isAnnual} 
                onChange={(e) => setIsAnnual(e.target.checked)}
                colorScheme="green"
              />
              <HStack>
                <Text fontWeight={isAnnual ? "bold" : "normal"} color={isAnnual ? currentTheme.colors.primary : currentTheme.colors.text.secondary}>
                  Anual
                </Text>
                <Badge bg="green.100" color="green.600" px={2} py={1} borderRadius="full" fontSize="xs">
                  20% OFF
                </Badge>
              </HStack>
            </HStack>
          </Card>
        </VStack>

        {/* Pricing Plans */}
        <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={8} mb={16}>
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              bg="white" 
              position="relative"
              border={plan.popular ? "3px solid" : "1px solid"}
              borderColor={plan.popular ? currentTheme.colors.primary : "gray.200"}
              _hover={{ 
                transform: 'translateY(-4px)', 
                boxShadow: 'xl',
                borderColor: currentTheme.colors.primary 
              }}
              transition="all 0.3s"
              h="fit-content"
            >
              {plan.popular && (
                <Badge
                  position="absolute"
                  top="-12px"
                  left="50%"
                  transform="translateX(-50%)"
                  bg={currentTheme.colors.primary}
                  color="white"
                  px={4}
                  py={1}
                  borderRadius="full"
                  fontSize="sm"
                  fontWeight="bold"
                >
                  MAIS POPULAR
                </Badge>
              )}

              <CardHeader textAlign="center" pb={4}>
                <VStack spacing={3}>
                  <Icon as={plan.icon} boxSize={12} color={`${plan.color}.500`} />
                  <VStack spacing={1}>
                    <Heading size="lg" color={currentTheme.colors.text.primary}>
                      {plan.name}
                    </Heading>
                    <Text fontSize="sm" color={currentTheme.colors.text.secondary}>
                      {plan.subtitle}
                    </Text>
                  </VStack>
                  
                  <VStack spacing={0}>
                    <HStack align="baseline">
                      <Text fontSize="4xl" fontWeight="bold" color={currentTheme.colors.text.primary}>
                        R$ {plan.price}
                      </Text>
                      {plan.originalPrice && (
                        <Text fontSize="lg" textDecoration="line-through" color={currentTheme.colors.text.tertiary}>
                          R$ {plan.originalPrice}
                        </Text>
                      )}
                    </HStack>
                    <Text fontSize="sm" color={currentTheme.colors.text.secondary}>
                      {plan.period}
                    </Text>
                    {plan.savings && (
                      <Badge bg="green.100" color="green.600" mt={2}>
                        {plan.savings}
                      </Badge>
                    )}
                  </VStack>
                  
                  <Text fontSize="sm" color={currentTheme.colors.text.secondary} textAlign="center">
                    {plan.description}
                  </Text>
                </VStack>
              </CardHeader>

              <CardBody pt={0}>
                <VStack spacing={6} align="stretch">
                  <Button
                    size="lg"
                    colorScheme={plan.popular ? "green" : "blue"}
                    variant={plan.popular ? "solid" : "outline"}
                    onClick={() => handlePlanSelect(plan.id)}
                    rightIcon={<FaArrowRight />}
                    _hover={{ transform: 'translateY(-1px)' }}
                  >
                    {plan.cta}
                  </Button>

                  <List spacing={3}>
                    {plan.features.map((feature, featureIndex) => (
                      <ListItem key={featureIndex}>
                        <HStack align="start" spacing={3}>
                          <ListIcon as={FaCheck} color="green.500" mt={0.5} />
                          <Text fontSize="sm" color={currentTheme.colors.text.primary}>
                            {feature}
                          </Text>
                        </HStack>
                      </ListItem>
                    ))}
                    {plan.notIncluded.map((feature, featureIndex) => (
                      <ListItem key={`not-${featureIndex}`}>
                        <HStack align="start" spacing={3}>
                          <ListIcon as={FaTimes} color="gray.400" mt={0.5} />
                          <Text fontSize="sm" color={currentTheme.colors.text.tertiary} opacity={0.7}>
                            {feature}
                          </Text>
                        </HStack>
                      </ListItem>
                    ))}
                  </List>
                </VStack>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>

        {/* Custom Plan CTA */}
        <Card bg="white" mb={16}>
          <CardBody p={8}>
            <Grid templateColumns={{ base: '1fr', md: '2fr 1fr' }} gap={8} alignItems="center">
              <VStack align="start" spacing={4}>
                <VStack align="start" spacing={2}>
                  <Heading size="lg" color={currentTheme.colors.text.primary}>
                    Precisa de algo personalizado?
                  </Heading>
                  <Text color={currentTheme.colors.text.secondary}>
                    Para grandes cooperativas, tradings ou necessidades específicas, criamos uma solução sob medida.
                  </Text>
                </VStack>
                
                <List spacing={2}>
                  <ListItem>
                    <HStack>
                      <ListIcon as={FaCheck} color="green.500" />
                      <Text fontSize="sm">Integração com sistemas existentes</Text>
                    </HStack>
                  </ListItem>
                  <ListItem>
                    <HStack>
                      <ListIcon as={FaCheck} color="green.500" />
                      <Text fontSize="sm">Branding personalizado (white-label)</Text>
                    </HStack>
                  </ListItem>
                  <ListItem>
                    <HStack>
                      <ListIcon as={FaCheck} color="green.500" />
                      <Text fontSize="sm">SLA dedicado e suporte premium</Text>
                    </HStack>
                  </ListItem>
                </List>
              </VStack>
              
              <VStack spacing={4}>
                <Button
                  size="lg"
                  colorScheme="purple"
                  rightIcon={<FaArrowRight />}
                  w="full"
                >
                  Solicitar Proposta
                </Button>
                <Text fontSize="sm" color={currentTheme.colors.text.secondary} textAlign="center">
                  Resposta em até 24h
                </Text>
              </VStack>
            </Grid>
          </CardBody>
        </Card>

        {/* Testimonials */}
        <VStack spacing={8} mb={16}>
          <VStack spacing={4} textAlign="center">
            <Heading size="lg" color={currentTheme.colors.text.primary}>
              O que nossos clientes dizem
            </Heading>
            <Text color={currentTheme.colors.text.secondary}>
              Histórias reais de produtores que transformaram seus negócios
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} w="full">
            {testimonials.map((testimonial, index) => (
              <Card key={index} bg="white">
                <CardBody>
                  <VStack spacing={4} align="start">
                    <HStack>
                      {[1,2,3,4,5].map(i => (
                        <Icon 
                          key={i} 
                          as={FaStar} 
                          color={i <= testimonial.rating ? "yellow.400" : "gray.300"} 
                          boxSize={4} 
                        />
                      ))}
                    </HStack>
                    
                    <Text fontSize="sm" color={currentTheme.colors.text.primary} fontStyle="italic">
                      <Icon as={FaQuoteLeft} mr={2} />
                      {testimonial.text}
                    </Text>
                    
                    <HStack>
                      <Avatar size="sm" src={testimonial.avatar} />
                      <VStack align="start" spacing={0}>
                        <Text fontSize="sm" fontWeight="bold" color={currentTheme.colors.text.primary}>
                          {testimonial.name}
                        </Text>
                        <Text fontSize="xs" color={currentTheme.colors.text.secondary}>
                          {testimonial.role}
                        </Text>
                      </VStack>
                    </HStack>
                  </VStack>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        </VStack>

        {/* FAQ */}
        <VStack spacing={8} mb={16}>
          <Heading size="lg" color={currentTheme.colors.text.primary} textAlign="center">
            Perguntas Frequentes
          </Heading>
          
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} w="full">
            {faq.map((item, index) => (
              <Card key={index} bg="white">
                <CardBody>
                  <VStack align="start" spacing={3}>
                    <Text fontWeight="bold" color={currentTheme.colors.text.primary}>
                      {item.question}
                    </Text>
                    <Text fontSize="sm" color={currentTheme.colors.text.secondary}>
                      {item.answer}
                    </Text>
                  </VStack>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        </VStack>

        {/* Final CTA */}
        <Card bg={currentTheme.colors.primary} color="white">
          <CardBody p={8}>
            <VStack spacing={6} textAlign="center">
              <VStack spacing={4}>
                <Heading size="xl">
                  Pronto para aumentar sua rentabilidade?
                </Heading>
                <Text fontSize="lg" opacity={0.9}>
                  Comece seu teste gratuito hoje e veja a diferença em sua fazenda
                </Text>
              </VStack>
              
              <HStack spacing={4}>
                <Button
                  size="lg"
                  bg="white"
                  color={currentTheme.colors.primary}
                  rightIcon={<FaRocket />}
                  _hover={{ bg: 'gray.100' }}
                >
                  Começar Teste Grátis
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  borderColor="white"
                  color="white"
                  _hover={{ bg: 'whiteAlpha.200' }}
                >
                  Falar com Especialista
                </Button>
              </HStack>
              
              <Text fontSize="sm" opacity={0.8}>
                ✓ Sem compromisso ✓ Cancelamento a qualquer momento ✓ Suporte incluído
              </Text>
            </VStack>
          </CardBody>
        </Card>
      </Container>
    </Box>
  );
};

export default Pricing;