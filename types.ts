
export type THType = 'none' | 'regular' | 'super';

export interface Car {
  id: string;
  marca: string;
  fabricante: string; // Nissan, Ferrari, etc.
  nome: string; // Full name (usually Fabricante + Model)
  ano: number;
  codigo: string;
  serie: string;
  tipoSerie: string;
  numeroNaSerie: number;
  totalNaSerie: number;
  numeroNoAno: number;
  totalNoAno: number;
  pais: string;
  dono: string;
  precoVenda: number;
  corSimplificada: string;
  cor: string;
  borrachudo: boolean;
  custom: boolean;
  // Added treasureHunt to satisfy existing component logic
  treasureHunt: boolean;
  thType: THType;
  guardado: string;
  produto: string;
  newModel: boolean;
  aVenda: boolean;
  imageUrl?: string;
  createdAt: number;
}

export type SortOption = 'newest' | 'oldest' | 'value-high' | 'value-low' | 'alphabetical';

export interface CollectionStats {
  totalCars: number;
  totalValue: number;
  averageValue: number;
  thRegular: number;
  thSuper: number;
  // Added treasureHunts to satisfy StatsHeader requirement
  treasureHunts: number;
}

export interface ManufacturerInfo {
  name: string;
  country: string;
  logo?: string;
}