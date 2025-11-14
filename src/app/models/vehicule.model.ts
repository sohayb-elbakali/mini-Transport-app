export interface Vehicule {
  id?: number;
  matricule: string;
  marque: string;
  model: string;
  capacite: number;
  status: 'available'|'in_service'|'maintenance';
}