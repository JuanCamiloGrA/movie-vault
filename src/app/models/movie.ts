/**
 * Interfaz que representa una película obtenida de la API.
 */
export interface Movie {
  id: number;
  title: string;
  description: string;
  year: number;
  image_url: string;
  genre: string;
  stars: number;
}
