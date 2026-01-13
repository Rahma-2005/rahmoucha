import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {faBell} from '@fortawesome/free-solid-svg-icons';
import { Service } from '../../services/service';

@Component({
  selector: 'app-searchbar',
  imports: [FontAwesomeModule],
  templateUrl: './searchbar.html',
  styleUrl: './searchbar.css',
})
export class Searchbar {
  faBell=faBell;
  service=inject(Service)


  searchmovie(title:string){
        this.service.getMovieList().subscribe(
      Response=>this.service.movielist=Response.filter(
        movie=>movie.title.toLowerCase().includes(title.toLowerCase())
      )
    )

  }
}
