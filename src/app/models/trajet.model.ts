export interface Trajet {
  id?: number;
  villeDepart: string;
  villeArrivee: string;
  heureDepart: string;
  heureArrivee?: string;
  vehiculeId?: number;
}
