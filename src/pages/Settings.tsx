import React, { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Grid,
  GridItem,
  Input,
  FormControl,
  FormLabel,
  Select,
  Switch,
  Button,
  Card,
  CardBody,
  VStack,
  HStack,
  Flex,
  Alert,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Icon,
  useToast,
  Radio,
  RadioGroup,
  Stack,
  Textarea,
} from '@chakra-ui/react';
import { WarningTwoIcon } from '@chakra-ui/icons';
import { FaUser, FaKey, FaBell, FaCog, FaSave, FaCoffee, FaFileUpload } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import { useThemeContext } from '../contexts/ThemeContext';

const Settings: React.FC = () => {
  const { currentTheme } = useThemeContext();
  const toast = useToast();
  const [activeTab, setActiveTab] = useState(0);

  // Estados da página ProducerData
  const [coffeeType, setCoffeeType] = useState('arabica');
  const [salesChannel, setSalesChannel] = useState('cooperativa');

  const [settings, setSettings] = useState({
    profile: {
      name: 'João Silva Santos',
      email: 'joao.silva@email.com',
      phone: '(35) 99999-9999',
      company: 'Fazenda Santa Rita',
      region: 'Sul de Minas'
    },
    apis: {
      commoditiesApi: 'sk-comm_***************',
      openWeather: 'api-weather_***************'
    },
    notifications: {
      priceAlerts: true,
      weatherAlerts: true,
      marketNews: true
    },
    preferences: {
      theme: 'light',
      language: 'pt-BR',
      autoRefresh: 5
    },
    producer: {
      farmName: 'Fazenda Santa Rita',
      area: '150',
      coffeeType: 'arabica',
      varietyType: 'mundo-novo',
      production: '3000',
      quality: '82',
      location: {
        state: 'MG',
        city: 'Machado',
        latitude: '-21.6792',
        longitude: '-45.9203'
      },
      costs: {
        production: '180',
        processing: '45',
        logistics: '25'
      },
      salesChannel: 'cooperativa'
    }
  });

  const handleInputChange = (section: string, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
  };


  const handleSave = () => {
    console.log('Configurações salvas:', settings);
    toast({
      title: 'Configurações Salvas',
      description: 'Suas configurações foram atualizadas com sucesso.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };


  const tabsData = [
    {
      id: 'profile',
      label: 'Perfil',
      icon: FaUser,
      content: (
        <VStack spacing={6} align="stretch">
          <Heading size="md" color={currentTheme.colors.text.primary}>
            Informações do Perfil
          </Heading>
          <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
            <FormControl>
              <FormLabel color={currentTheme.colors.text.primary}>Nome Completo</FormLabel>
              <Input
                value={settings.profile.name}
                onChange={(e) => handleInputChange('profile', 'name', e.target.value)}
                bg="white"
              />
            </FormControl>
            <FormControl>
              <FormLabel color={currentTheme.colors.text.primary}>Email</FormLabel>
              <Input
                type="email"
                value={settings.profile.email}
                onChange={(e) => handleInputChange('profile', 'email', e.target.value)}
                bg="white"
              />
            </FormControl>
            <FormControl>
              <FormLabel color={currentTheme.colors.text.primary}>Telefone</FormLabel>
              <Input
                value={settings.profile.phone}
                onChange={(e) => handleInputChange('profile', 'phone', e.target.value)}
                bg="white"
              />
            </FormControl>
            <FormControl>
              <FormLabel color={currentTheme.colors.text.primary}>Empresa/Fazenda</FormLabel>
              <Input
                value={settings.profile.company}
                onChange={(e) => handleInputChange('profile', 'company', e.target.value)}
                bg="white"
              />
            </FormControl>
          </Grid>
        </VStack>
      )
    },
    {
      id: 'apis',
      label: 'APIs',
      icon: FaKey,
      content: (
        <VStack spacing={6} align="stretch">
          <Heading size="md" color={currentTheme.colors.text.primary}>
            Configuração de APIs
          </Heading>
          
          <Alert status="warning" borderRadius="lg">
            <WarningTwoIcon />
            <Box>
              <Text fontWeight="bold">Segurança das Chaves API</Text>
              <Text fontSize="sm">
                Configure suas chaves de API para obter dados em tempo real. Mantenha suas chaves seguras.
              </Text>
            </Box>
          </Alert>

          <VStack spacing={4}>
            <Card w="100%" bg="white">
              <CardBody>
                <VStack align="stretch" spacing={3}>
                  <Box>
                    <Heading size="sm" color={currentTheme.colors.text.primary}>Commodities API</Heading>
                    <Text fontSize="sm" color={currentTheme.colors.text.secondary}>Preços de commodities em tempo real</Text>
                  </Box>
                  <Input
                    type="password"
                    value={settings.apis.commoditiesApi}
                    onChange={(e) => handleInputChange('apis', 'commoditiesApi', e.target.value)}
                    placeholder="Insira sua chave de API"
                    bg="white"
                  />
                </VStack>
              </CardBody>
            </Card>
            
            <Card w="100%" bg="white">
              <CardBody>
                <VStack align="stretch" spacing={3}>
                  <Box>
                    <Heading size="sm" color={currentTheme.colors.text.primary}>OpenWeatherMap</Heading>
                    <Text fontSize="sm" color={currentTheme.colors.text.secondary}>Dados meteorológicos e alertas climáticos</Text>
                  </Box>
                  <Input
                    type="password"
                    value={settings.apis.openWeather}
                    onChange={(e) => handleInputChange('apis', 'openWeather', e.target.value)}
                    placeholder="Insira sua chave de API"
                    bg="white"
                  />
                </VStack>
              </CardBody>
            </Card>
          </VStack>
        </VStack>
      )
    },
    {
      id: 'notifications',
      label: 'Notificações',
      icon: FaBell,
      content: (
        <VStack spacing={6} align="stretch">
          <Heading size="md" color={currentTheme.colors.text.primary}>
            Configurações de Notificações
          </Heading>
          
          <VStack spacing={4}>
            <Card w="100%" bg="white">
              <CardBody>
                <Flex align="center" justify="space-between">
                  <Box>
                    <Heading size="sm" color={currentTheme.colors.text.primary}>Alertas de Preço</Heading>
                    <Text fontSize="sm" color={currentTheme.colors.text.secondary}>Notificações quando os preços atingirem limites</Text>
                  </Box>
                  <Switch
                    isChecked={settings.notifications.priceAlerts}
                    onChange={(e) => handleInputChange('notifications', 'priceAlerts', e.target.checked)}
                    colorScheme="blue"
                  />
                </Flex>
              </CardBody>
            </Card>

            <Card w="100%" bg="white">
              <CardBody>
                <Flex align="center" justify="space-between">
                  <Box>
                    <Heading size="sm" color={currentTheme.colors.text.primary}>Alertas Climáticos</Heading>
                    <Text fontSize="sm" color={currentTheme.colors.text.secondary}>Condições climáticas que podem afetar a produção</Text>
                  </Box>
                  <Switch
                    isChecked={settings.notifications.weatherAlerts}
                    onChange={(e) => handleInputChange('notifications', 'weatherAlerts', e.target.checked)}
                    colorScheme="blue"
                  />
                </Flex>
              </CardBody>
            </Card>

            <Card w="100%" bg="white">
              <CardBody>
                <Flex align="center" justify="space-between">
                  <Box>
                    <Heading size="sm" color={currentTheme.colors.text.primary}>Notícias do Mercado</Heading>
                    <Text fontSize="sm" color={currentTheme.colors.text.secondary}>Atualizações sobre notícias relevantes do mercado de café</Text>
                  </Box>
                  <Switch
                    isChecked={settings.notifications.marketNews}
                    onChange={(e) => handleInputChange('notifications', 'marketNews', e.target.checked)}
                    colorScheme="blue"
                  />
                </Flex>
              </CardBody>
            </Card>
          </VStack>
        </VStack>
      )
    },
    {
      id: 'preferences',
      label: 'Preferências',
      icon: FaCog,
      content: (
        <VStack spacing={6} align="stretch">
          <Heading size="md" color={currentTheme.colors.text.primary}>
            Preferências do Sistema
          </Heading>
          
          <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
            <FormControl>
              <FormLabel color={currentTheme.colors.text.primary}>Tema</FormLabel>
              <Select
                value={settings.preferences.theme}
                onChange={(e) => handleInputChange('preferences', 'theme', e.target.value)}
                bg="white"
              >
                <option value="light">Claro</option>
                <option value="dark">Escuro</option>
                <option value="system">Sistema</option>
              </Select>
            </FormControl>
            
            <FormControl>
              <FormLabel color={currentTheme.colors.text.primary}>Idioma</FormLabel>
              <Select
                value={settings.preferences.language}
                onChange={(e) => handleInputChange('preferences', 'language', e.target.value)}
                bg="white"
              >
                <option value="pt-BR">Português (Brasil)</option>
                <option value="en-US">English (US)</option>
                <option value="es-ES">Español</option>
              </Select>
            </FormControl>
          </Grid>
        </VStack>
      )
    },
    {
      id: 'producer',
      label: 'Dados do Produtor',
      icon: FaCoffee,
      content: (
        <VStack spacing={6} align="stretch">
          <Heading size="md" color={currentTheme.colors.text.primary}>
            Atualização de Dados da Produção - Safra 2024/2025
          </Heading>
          
          <Alert status="info" borderRadius="16px">
            <WarningTwoIcon />
            <Text fontSize="sm">
              Estes dados são usados para calcular suas análises personalizadas e não são compartilhados sem sua autorização.
            </Text>
          </Alert>

          {/* Produção */}
          <Card borderRadius="16px" bg="white">
            <CardBody>
              <VStack align="stretch" spacing={4}>
                <Heading size="sm" color={currentTheme.colors.text.primary}>
                  Dados de Produção
                </Heading>
                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl isRequired>
                    <FormLabel>Volume Produzido (Safra 2024/25)</FormLabel>
                    <Input type="number" placeholder="Número de sacas" bg="white" />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Área Plantada Total</FormLabel>
                    <Input type="number" placeholder="Hectares" bg="white" />
                  </FormControl>
                </Grid>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl isRequired>
                    <FormLabel>Produtividade Média</FormLabel>
                    <Input type="number" placeholder="Sacas por hectare" bg="white" />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Idade Média dos Cafezais</FormLabel>
                    <Select placeholder="Selecione a faixa" bg="white">
                      <option value="1-5">1-5 anos</option>
                      <option value="6-10">6-10 anos</option>
                      <option value="11-20">11-20 anos</option>
                      <option value="20+">Mais de 20 anos</option>
                    </Select>
                  </FormControl>
                </Grid>

                <FormControl isRequired>
                  <FormLabel>Tipo de Café Cultivado</FormLabel>
                  <RadioGroup value={coffeeType} onChange={setCoffeeType}>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                      <Radio value="arabica">Arábica (100%)</Radio>
                      <Radio value="robusta">Robusta/Conilon (100%)</Radio>
                      <Radio value="ambos">Ambos (especificar proporção)</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>

                {coffeeType === 'ambos' && (
                  <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                    <FormControl>
                      <FormLabel>% Arábica</FormLabel>
                      <Input type="number" placeholder="Percentual de Arábica" bg="white" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>% Robusta</FormLabel>
                      <Input type="number" placeholder="Percentual de Robusta" bg="white" />
                    </FormControl>
                  </Grid>
                )}

                <FormControl>
                  <FormLabel>Variedades Cultivadas</FormLabel>
                  <Textarea placeholder="Ex: Mundo Novo, Catuaí Vermelho, Bourbon..." rows={3} bg="white" />
                </FormControl>
              </VStack>
            </CardBody>
          </Card>

          {/* Localização */}
          <Card borderRadius="16px" bg="white">
            <CardBody>
              <VStack align="stretch" spacing={4}>
                <Heading size="sm" color={currentTheme.colors.text.primary}>
                  Localização
                </Heading>
                
                <Alert status="info" borderRadius="16px">
                  <WarningTwoIcon />
                  <Text fontSize="sm">
                    Dados de localização são essenciais para cálculos climáticos e análises regionais precisas.
                  </Text>
                </Alert>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl isRequired>
                    <FormLabel>Estado</FormLabel>
                    <Select placeholder="Selecione o estado" bg="white">
                      <option value="MG">Minas Gerais</option>
                      <option value="SP">São Paulo</option>
                      <option value="ES">Espírito Santo</option>
                      <option value="BA">Bahia</option>
                      <option value="PR">Paraná</option>
                      <option value="RJ">Rio de Janeiro</option>
                      <option value="GO">Goiás</option>
                      <option value="MT">Mato Grosso</option>
                      <option value="RO">Rondônia</option>
                    </Select>
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Região Cafeeira</FormLabel>
                    <Select placeholder="Selecione a região" bg="white">
                      <option value="cerrado-mg">Cerrado Mineiro</option>
                      <option value="sul-mg">Sul de Minas</option>
                      <option value="mogiana">Mogiana</option>
                      <option value="matas-mg">Matas de Minas</option>
                      <option value="montanhas-es">Montanhas do ES</option>
                      <option value="oeste-ba">Oeste da Bahia</option>
                      <option value="norte-pr">Norte do Paraná</option>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl isRequired>
                    <FormLabel>Latitude</FormLabel>
                    <Input type="number" step="0.000001" placeholder="-21.1767" bg="white" />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Longitude</FormLabel>
                    <Input type="number" step="0.000001" placeholder="-47.8208" bg="white" />
                  </FormControl>
                </Grid>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl>
                    <FormLabel>Altitude Média (metros)</FormLabel>
                    <Input type="number" placeholder="Ex: 1200" bg="white" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Cooperativa Local</FormLabel>
                    <Input placeholder="Nome da cooperativa (se associado)" bg="white" />
                  </FormControl>
                </Grid>

                <FormControl>
                  <FormLabel>Observações sobre Microclima</FormLabel>
                  <Textarea placeholder="Características específicas da região, microclima, etc." rows={3} bg="white" />
                </FormControl>
              </VStack>
            </CardBody>
          </Card>

          {/* Qualidade */}
          <Card borderRadius="16px" bg="white">
            <CardBody>
              <VStack align="stretch" spacing={4}>
                <Heading size="sm" color={currentTheme.colors.text.primary}>
                  Qualidade
                </Heading>
                
                <Alert status="warning" borderRadius="16px">
                  <WarningTwoIcon />
                  <Text fontSize="sm">
                    Dados de qualidade são cruciais para calcular prêmios de preço e posicionamento no mercado.
                  </Text>
                </Alert>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl>
                    <FormLabel>Classificação Predominante</FormLabel>
                    <Select placeholder="Selecione o tipo" bg="white">
                      <option value="tipo2">Tipo 2</option>
                      <option value="tipo3">Tipo 3</option>
                      <option value="tipo4">Tipo 4</option>
                      <option value="tipo5">Tipo 5</option>
                      <option value="tipo6">Tipo 6</option>
                      <option value="tipo7">Tipo 7</option>
                      <option value="tipo8">Tipo 8</option>
                    </Select>
                  </FormControl>
                  <FormControl>
                    <FormLabel>Bebida Predominante</FormLabel>
                    <Select placeholder="Selecione a bebida" bg="white">
                      <option value="estritamente-mole">Estritamente Mole</option>
                      <option value="mole">Mole</option>
                      <option value="apenas-mole">Apenas Mole</option>
                      <option value="duro">Duro</option>
                      <option value="riado">Riado</option>
                      <option value="rio">Rio</option>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl>
                    <FormLabel>Peneiras Predominantes</FormLabel>
                    <Input placeholder="Ex: 16/17/18" bg="white" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Score SCA (se conhecido)</FormLabel>
                    <Input type="number" min="0" max="100" placeholder="Ex: 84" bg="white" />
                  </FormControl>
                </Grid>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl>
                    <FormLabel>Defeitos Tipo 1</FormLabel>
                    <Input type="number" placeholder="Quantidade por amostra" bg="white" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Defeitos Tipo 2</FormLabel>
                    <Input type="number" placeholder="Quantidade por amostra" bg="white" />
                  </FormControl>
                </Grid>

                <FormControl>
                  <FormLabel>Processo de Beneficiamento</FormLabel>
                  <RadioGroup>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                      <Radio value="via-seca">Via Seca (Natural)</Radio>
                      <Radio value="via-umida">Via Úmida (Lavado)</Radio>
                      <Radio value="semi-lavado">Semi-lavado</Radio>
                      <Radio value="honey">Honey/Pulped Natural</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>

                <FormControl>
                  <FormLabel>Laudo de Classificação (Opcional)</FormLabel>
                  <Card
                    bg={currentTheme.colors.background.tertiary}
                    borderWidth={2}
                    borderStyle="dashed"
                    p={4}
                    textAlign="center"
                    cursor="pointer"
                    _hover={{ bg: currentTheme.colors.background.secondary }}
                  >
                    <Icon as={FaFileUpload} boxSize={10} color={currentTheme.colors.text.secondary} mb={2} />
                    <Text fontWeight="medium" color={currentTheme.colors.text.primary}>
                      Arraste o arquivo ou clique para enviar
                    </Text>
                    <Text fontSize="sm" color={currentTheme.colors.text.secondary}>
                      PDF, JPG ou PNG até 5MB
                    </Text>
                  </Card>
                </FormControl>
              </VStack>
            </CardBody>
          </Card>

          {/* Custos */}
          <Card borderRadius="16px" bg="white">
            <CardBody>
              <VStack align="stretch" spacing={4}>
                <Heading size="sm" color={currentTheme.colors.text.primary}>
                  Custos
                </Heading>
                
                <Alert status="info" borderRadius="16px">
                  <WarningTwoIcon />
                  <Text fontSize="sm">
                    Estrutura de custos ajuda a calcular margem líquida e rentabilidade por canal de venda.
                  </Text>
                </Alert>

                <Heading size="sm" color={currentTheme.colors.text.primary}>
                  Custos de Produção (R$/hectare)
                </Heading>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl>
                    <FormLabel>Mão de Obra</FormLabel>
                    <Input type="number" placeholder="Ex: 2500" bg="white" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Insumos (Adubos, Defensivos)</FormLabel>
                    <Input type="number" placeholder="Ex: 3200" bg="white" />
                  </FormControl>
                </Grid>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl>
                    <FormLabel>Combustível e Energia</FormLabel>
                    <Input type="number" placeholder="Ex: 800" bg="white" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Manutenção de Equipamentos</FormLabel>
                    <Input type="number" placeholder="Ex: 600" bg="white" />
                  </FormControl>
                </Grid>

                <Heading size="sm" mt={6} color={currentTheme.colors.text.primary}>
                  Custos Pós-Colheita (R$/saca)
                </Heading>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl>
                    <FormLabel>Beneficiamento</FormLabel>
                    <Input type="number" placeholder="Ex: 15" bg="white" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Armazenagem</FormLabel>
                    <Input type="number" placeholder="Ex: 8" bg="white" />
                  </FormControl>
                </Grid>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl>
                    <FormLabel>Transporte até Cooperativa</FormLabel>
                    <Input type="number" placeholder="Ex: 12" bg="white" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Classificação e Análises</FormLabel>
                    <Input type="number" placeholder="Ex: 5" bg="white" />
                  </FormControl>
                </Grid>

                <FormControl>
                  <FormLabel>Outros Custos Fixos (R$/hectare/ano)</FormLabel>
                  <Textarea placeholder="Impostos, seguros, depreciação de equipamentos..." rows={3} bg="white" />
                </FormControl>
              </VStack>
            </CardBody>
          </Card>

          {/* Comercialização */}
          <Card borderRadius="16px" bg="white">
            <CardBody>
              <VStack align="stretch" spacing={4}>
                <Heading size="sm" color={currentTheme.colors.text.primary}>
                  Comercialização
                </Heading>

                <FormControl>
                  <FormLabel>Canal de Venda Principal</FormLabel>
                  <RadioGroup value={salesChannel} onChange={setSalesChannel}>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                      <Radio value="cooperativa">Cooperativa</Radio>
                      <Radio value="corretor">Corretor</Radio>
                      <Radio value="venda-direta">Venda Direta</Radio>
                      <Radio value="misto">Múltiplos Canais</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>

                {salesChannel === 'cooperativa' && (
                  <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                    <FormControl>
                      <FormLabel>Nome da Cooperativa</FormLabel>
                      <Input placeholder="Ex: COOXUPÉ, COCATREL..." bg="white" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Taxa/Comissão (%)</FormLabel>
                      <Input type="number" step="0.1" placeholder="Ex: 0.5" bg="white" />
                    </FormControl>
                  </Grid>
                )}

                {salesChannel === 'corretor' && (
                  <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                    <FormControl>
                      <FormLabel>Corretoras Utilizadas</FormLabel>
                      <Input placeholder="Nome das principais corretoras" bg="white" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Comissão Média (%)</FormLabel>
                      <Input type="number" step="0.1" placeholder="Ex: 0.75" bg="white" />
                    </FormControl>
                  </Grid>
                )}

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl>
                    <FormLabel>Prazo Médio de Pagamento</FormLabel>
                    <Select placeholder="Selecione" bg="white">
                      <option value="vista">À vista</option>
                      <option value="30dias">30 dias</option>
                      <option value="60dias">60 dias</option>
                      <option value="90dias">90 dias</option>
                      <option value="safra">Pagamento na safra</option>
                    </Select>
                  </FormControl>
                  <FormControl>
                    <FormLabel>Volume Médio por Venda</FormLabel>
                    <Input type="number" placeholder="Sacas por operação" bg="white" />
                  </FormControl>
                </Grid>

                <FormControl>
                  <FormLabel>Estratégia de Preços</FormLabel>
                  <RadioGroup>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                      <Radio value="spot">Venda no mercado spot</Radio>
                      <Radio value="contratos">Contratos a termo</Radio>
                      <Radio value="misto-pricing">Mix de estratégias</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>

                <FormControl>
                  <FormLabel>Experiência com Exportação</FormLabel>
                  <RadioGroup>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                      <Radio value="nunca">Nunca exportei</Radio>
                      <Radio value="indireta">Exportação indireta</Radio>
                      <Radio value="direta">Exportação direta</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>
              </VStack>
            </CardBody>
          </Card>

          {/* Proteção */}
          <Card borderRadius="16px" bg="white">
            <CardBody>
              <VStack align="stretch" spacing={4}>
                <Heading size="sm" color={currentTheme.colors.text.primary}>
                  Proteção e Hedge
                </Heading>
                
                <Alert status="warning" borderRadius="16px">
                  <WarningTwoIcon />
                  <Text fontSize="sm">
                    Ferramentas de proteção ajudam a gerenciar riscos de preço e garantir rentabilidade.
                  </Text>
                </Alert>

                <FormControl>
                  <FormLabel>Experiência com Hedge</FormLabel>
                  <RadioGroup>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                      <Radio value="nunca">Nunca usei</Radio>
                      <Radio value="basico">Conhecimento básico</Radio>
                      <Radio value="experiente">Uso regularmente</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
                  <FormControl>
                    <FormLabel>Percentual da Safra a Proteger</FormLabel>
                    <Select placeholder="Selecione" bg="white">
                      <option value="0-20">0-20%</option>
                      <option value="20-40">20-40%</option>
                      <option value="40-60">40-60%</option>
                      <option value="60-80">60-80%</option>
                    </Select>
                  </FormControl>
                  <FormControl>
                    <FormLabel>Perfil de Risco</FormLabel>
                    <Select placeholder="Selecione" bg="white">
                      <option value="conservador">Conservador</option>
                      <option value="moderado">Moderado</option>
                      <option value="agressivo">Agressivo</option>
                    </Select>
                  </FormControl>
                </Grid>

                <FormControl>
                  <FormLabel>Preço Meta para Safra (R$/saca)</FormLabel>
                  <Input type="number" placeholder="Ex: 650" bg="white" />
                </FormControl>

                <FormControl>
                  <FormLabel>Seguro Rural</FormLabel>
                  <RadioGroup>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                      <Radio value="nenhum">Não possuo</Radio>
                      <Radio value="proagro">PROAGRO</Radio>
                      <Radio value="privado">Seguro Privado</Radio>
                      <Radio value="ambos">PROAGRO + Privado</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>

                <FormControl>
                  <FormLabel>Interesse em Assessoria Financeira</FormLabel>
                  <RadioGroup>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                      <Radio value="sim">Sim, tenho interesse</Radio>
                      <Radio value="talvez">Talvez no futuro</Radio>
                      <Radio value="nao">Não tenho interesse</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>
              </VStack>
            </CardBody>
          </Card>

          {/* Observações Finais */}
          <Card borderRadius="16px" bg="white">
            <CardBody>
              <VStack align="stretch" spacing={4}>
                <Heading size="sm" color={currentTheme.colors.text.primary}>
                  Observações Finais
                </Heading>
                
                <FormControl>
                  <FormLabel>Informações Adicionais</FormLabel>
                  <Textarea
                    placeholder="Informações adicionais relevantes sobre sua produção..."
                    rows={4}
                    bg="white"
                  />
                </FormControl>
              </VStack>
            </CardBody>
          </Card>

          <Alert status="success" borderRadius="16px">
            <WarningTwoIcon />
            <Box>
              <Text fontWeight="bold">Importante:</Text>
              <Text fontSize="sm">
                Mantenha seus dados sempre atualizados para obter análises mais precisas e alertas personalizados.
              </Text>
            </Box>
          </Alert>
        </VStack>
      )
    }
  ];

  return (
    <Box bg={currentTheme.colors.background.secondary} minH="100vh">
      <PageHeader 
        title="Configurações do Sistema" 
        subtitle="Gerencie suas configurações e preferências"
        icon={FaCog}
      />
      
      <Container maxW="container.2xl" py={4}>
        <Tabs 
          index={activeTab} 
          onChange={setActiveTab} 
          variant="enclosed" 
          colorScheme="blue"
        >
          <TabList>
            {tabsData.map((tab) => {
              const Icon = tab.icon;
              return (
                <Tab key={tab.id}>
                  <HStack>
                    <Icon />
                    <Text>{tab.label}</Text>
                  </HStack>
                </Tab>
              );
            })}
          </TabList>
          
          <TabPanels>
            {tabsData.map((tab) => (
              <TabPanel key={tab.id} p={0} pt={4}>
                <Grid templateColumns={{ base: '1fr' }} gap={4}>
                  <GridItem>
                    <Card borderRadius="16px" bg="white">
                      <CardBody p={6}>
                        {tab.content}
                      </CardBody>
                    </Card>
                  </GridItem>
                </Grid>
              </TabPanel>
            ))}
          </TabPanels>
        </Tabs>
        
        <Flex justify="end" mt={6}>
          <Button
            leftIcon={<FaSave />}
            colorScheme="blue"
            size="lg"
            onClick={handleSave}
            bg={currentTheme.colors.primary}
            _hover={{ bg: currentTheme.colors.secondary }}
          >
            Salvar Configurações
          </Button>
        </Flex>
      </Container>
    </Box>
  );
};

export default Settings;