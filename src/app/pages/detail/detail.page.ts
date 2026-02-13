import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Movie } from '../../models/movie';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-detail',
  templateUrl: 'detail.page.html',
  styleUrls: ['detail.page.scss'],
  standalone: false,
})
export class DetailPage implements OnInit {

  movie: Movie | undefined;
  errorMessage: string = '';
  isLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadMovie(id);
  }

  /**
   * Carga una película específica buscándola en la lista completa.
   */
  loadMovie(id: number): void {
    this.isLoading = true;
    this.movieService.getMovies().subscribe({
      next: (movies) => {
        this.movie = movies.find(m => m.id === id);
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.isLoading = false;
      }
    });
  }

  /**
   * Genera arreglo de estrellas para la calificación visual.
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
