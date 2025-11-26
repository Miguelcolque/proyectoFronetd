import React from 'react';
import { Box, SimpleGrid, Heading, Text, useColorModeValue } from '@chakra-ui/react';
import { Card } from '../components/atoms/Card';
import { useQuery } from '@tanstack/react-query';
import { vacasApi, produccionApi, distribucionApi } from '../services/api';

const StatCard = ({ title, value, icon, color }: { title: string; value: string | number; icon: React.ReactNode; color: string }) => (
  <Card>
    <Box>
      <Text color="gray.500" fontSize="sm">
        {title}
      </Text>
      <Heading size="lg" color={color} my={2}>
        {value}
      </Heading>
      <Box color={color} mt={2}>
        {icon}
      </Box>
    </Box>
  </Card>
);

const HomePage: React.FC = () => {
  const { data: vacasData } = useQuery(['vacas'], () => vacasApi.getAll().then(res => res.data));
  const { data: produccionData } = useQuery(['produccion'], () => produccionApi.getAll().then(res => res.data));
  const { data: distribucionData } = useQuery(['distribucion'], () => distribucionApi.getAll().then(res => res.data));

  // Calcular estadísticas
  const totalVacas = vacasData?.length || 0;
  const totalProduccionHoy = produccionData
    ?.filter((p: any) => new Date(p.fecha).toDateString() === new Date().toDateString())
    .reduce((sum: number, p: any) => sum + p.litrosLeche, 0) || 0;
  
  const distribucionPendiente = distribucionData
    ?.filter((d: any) => d.estado === 'pendiente')
    .reduce((sum: number, d: any) => sum + d.cantidadLitros, 0) || 0;

  const cardBg = useColorModeValue('white', 'gray.700');
  const textColor = useColorModeValue('gray.800', 'white');

  return (
    <Box>
      <Heading mb={8} color={textColor}>
        Panel de Control de la Granja
      </Heading>
      
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mb={8}>
        <StatCard 
          title="Total de Vacas" 
          value={totalVacas} 
          icon="🐄"
          color="blue.500"
        />
        <StatCard 
          title="Producción de Hoy (L)" 
          value={totalProduccionHoy.toFixed(2)} 
          icon="🥛"
          color="green.500"
        />
        <StatCard 
          title="Distribución Pendiente (L)" 
          value={distribucionPendiente.toFixed(2)} 
          icon="🚚"
          color="orange.500"
        />
      </SimpleGrid>

      <Card>
        <Heading size="md" mb={4}>
          Bienvenido al Sistema de Gestión de Granja
        </Heading>
        <Text mb={4}>
          Este es el panel de control principal donde puedes monitorear y gestionar todos los aspectos de tu granja lechera.
        </Text>
        <Text>
          Utiliza el menú de navegación superior para acceder a las diferentes secciones:
        </Text>
        <Box as="ul" mt={2} pl={5}>
          <Box as="li" mb={2}><strong>Vacas:</strong> Gestiona el inventario de vacas y su información.</Box>
          <Box as="li" mb={2}><strong>Empleados:</strong> Administra la información del personal.</Box>
          <Box as="li" mb={2}><strong>Producción:</strong> Registra y monitorea la producción diaria de leche.</Box>
          <Box as="li"><strong>Distribución:</strong> Controla los envíos y distribución de la leche.</Box>
        </Box>
      </Card>
    </Box>
  );
};

export default HomePage;
