import React from 'react';
import { Badge, BadgeProps } from '@chakra-ui/react';

// Tags são para categorias/tipos/labels
// Características: formato levemente arredondado, fundo mais sólido que pills, sem borda

export type TagCategory = 'market' | 'climate' | 'technology' | 'export' | 'sustainability' | 'politics' | 'research' | 'default';
export type TagSize = 'sm' | 'md';

interface StatusTagProps extends Omit<BadgeProps, 'variant' | 'size'> {
  category: TagCategory;
  size?: TagSize;
  children: React.ReactNode;
}

const StatusTag: React.FC<StatusTagProps> = ({
  category,
  size = 'sm',
  children,
  ...props
}) => {
  // Tags usam o mesmo sistema de cores das pills mas mantêm formato característico
  // Estilo consistente com pills mas com formato retangular e texto uppercase
  const getTagStyles = () => {
    const baseStyles = {
      borderRadius: "24px", // Menos arredondado que pills - mantém formato de tag
      fontWeight: '600',
      textTransform: 'uppercase' as const,
      letterSpacing: '0.05em',
      borderWidth: '1px', // Borda sutil como nas pills
      transition: 'all 0.2s',
    };

    const sizeStyles = size === 'md'
      ? { px: 3, py: 1, fontSize: 'xs' }
      : { px: 2, py: 0.5, fontSize: '2xs' };

    // Mapeamento usando as mesmas cores semânticas das pills
    switch (category) {
      case 'market':
        return {
          ...baseStyles,
          ...sizeStyles,
          bg: 'blue.50',
          color: 'blue.600',
          borderColor: 'blue.200',
        };
      case 'climate':
        return {
          ...baseStyles,
          ...sizeStyles,
          bg: 'blue.50',
          color: 'blue.600',
          borderColor: 'blue.200',
        };
      case 'technology':
        return {
          ...baseStyles,
          ...sizeStyles,
          bg: 'teal.50',
          color: 'teal.600',
          borderColor: 'teal.200',
        };
      case 'export':
        return {
          ...baseStyles,
          ...sizeStyles,
          bg: 'orange.50',
          color: 'orange.600',
          borderColor: 'orange.200',
        };
      case 'sustainability':
        return {
          ...baseStyles,
          ...sizeStyles,
          bg: 'green.50',
          color: 'green.600',
          borderColor: 'green.200',
        };
      case 'politics':
        return {
          ...baseStyles,
          ...sizeStyles,
          bg: 'orange.50',
          color: 'orange.600',
          borderColor: 'orange.200',
        };
      case 'research':
        return {
          ...baseStyles,
          ...sizeStyles,
          bg: 'brown.50',
          color: 'brown.600',
          borderColor: 'brown.200',
        };
      default:
        return {
          ...baseStyles,
          ...sizeStyles,
          bg: 'gray.50',
          color: 'gray.600',
          borderColor: 'gray.200',
        };
    }
  };

  return (
    <Badge
      {...getTagStyles()}
      display="inline-block"
      w="fit-content"
      {...props}
    >
      {children}
    </Badge>
  );
};

// Removido: Helper functions de manipulação de hex/rgb (não são mais necessários)

// Helper function para mapear categorias em português
export const getTagCategory = (category: string): TagCategory => {
  const normalized = category.toLowerCase();
  
  if (normalized === 'mercado' || normalized === 'market') return 'market';
  if (normalized === 'clima' || normalized === 'climate' || normalized === 'weather') return 'climate';
  if (normalized === 'tecnologia' || normalized === 'technology' || normalized === 'tech') return 'technology';
  if (normalized === 'exportação' || normalized === 'export') return 'export';
  if (normalized === 'sustentabilidade' || normalized === 'sustainability') return 'sustainability';
  if (normalized === 'política' || normalized === 'politics' || normalized === 'policy') return 'politics';
  if (normalized === 'pesquisa' || normalized === 'research') return 'research';
  
  return 'default';
};

export default StatusTag;