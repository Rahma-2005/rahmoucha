import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environments.prod';
import { Movie } from '../interface/movie';

@Injectable({
  providedIn: 'root',
})
export class Service {

  private http = inject(HttpClient)
  private apiKey = environment.apiKey
  public movielist:Movie[]=[]
  public wishlist:Movie[]=[]

  getMovieList():Observable<Movie[]>{
    return this.http.get(`https://api.themoviedb.org/3/movie/now_playing?api_key=${this.apiKey}`).pipe(map((Response:any)=>Response.results))
  }
  getmoviebyid(id:number):Observable<Movie>{
    return this.http.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${this.apiKey}`).pipe(map((Response:any)=>Response))

  }
  
}
