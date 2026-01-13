import { Component, inject, OnInit } from '@angular/core';
import { Service } from '../../services/service';
import { Movie } from '../../interface/movie';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movielist',
  imports: [],
  templateUrl: './movielist.html',
  styleUrl: './movielist.css',
})
export class Movielist implements OnInit{

  service=inject(Service)
  router=inject(Router)

  ngOnInit(): void {
            this.service.getMovieList().subscribe(
        Response=>{this.service.movielist=Response

        }
      )
  }
  navigateTo(id:number){
    this.router.navigate(['',id])

  }


  
}
