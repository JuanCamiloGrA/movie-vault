import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiUrl = 'https://devsapihub.com/api-movies';

  constructor(private http: HttpClient) { }

  /**
   * Obtiene la lista de películas desde la API.
   * Si no hay conexión, lanza un error que el componente puede manejar.
   */
  getMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Error al obtener películas:', error);
        return throwError(() => new Error('Verifica tu conexión'));
      })
    );
  }
}
