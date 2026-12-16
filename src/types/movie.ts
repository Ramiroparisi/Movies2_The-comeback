export interface Movie {
  id: number;
  titulo: string;
  anioEstreno: number;
  descripcion: string;
  directores: string[];
  protagonistas: string[];
  rating: number;
}