import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Service } from '../../services/service';
import { Movie } from '../../interface/movie';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-moviecard',
  imports: [NgStyle],
  templateUrl: './moviecard.html',
  styleUrl: './moviecard.css',
})
export class Moviecard implements OnInit {
  route=inject(ActivatedRoute)
  service=inject(Service)
  movieid:number=0
  selectedmovie:Movie|null=null
  buttonDisabled:boolean=false
  ngOnInit(): void {
      this.movieid=this.route.snapshot.params['id']
      if(this.service.wishlist.find(movie=>movie.id==this.movieid)){
        this.buttonDisabled=true
      }
      this.service.getmoviebyid(this.movieid).subscribe(
        Response=>this.selectedmovie=Response
      )
  }
  addtowishlist(movie:Movie){
    this.service.wishlist.push(movie)
    this.buttonDisabled=true

  }

}
