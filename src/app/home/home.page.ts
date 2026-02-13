import { Component, OnInit } from '@angular/core';
import { Movie } from '../models/movie';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {

  movies: Movie[] = [];
  errorMessage: string = '';
  isLoading: boolean = true;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  /**
   * Carga las películas desde el servicio.
   * Muestra mensaje de error si no hay conexión.
   */
  loadMovies(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.movieService.getMovies().subscribe({
      next: (data) => {
        this.movies = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.isLoading = false;
      }
    });
  }

  /**
   * trackBy para optimizar el rendimiento del *ngFor.
   * Evita que Angular re-renderice elementos que no cambiaron.
   */
  trackByMovieId(index: number, movie: Movie): number {
    return movie.id;
  }

  /**
   * Genera un arreglo de estrellas para mostrar la calificación.
   */
  getStars(stars: number): string[] {
    const result: string[] = [];
    const fullStars = Math.floor(stars);
    const hasHalf = (stars - fullStars) >= 0.3;

    for (let i = 0; i < fullStars; i++) {
      result.push('star');
    }
    if (hasHalf) {
      result.push('star-half');
    }
    while (result.length < 5) {
      result.push('star-outline');
    }
    return result;
  }
}
