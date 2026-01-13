import { Component, inject } from '@angular/core';
import { Service } from '../../services/service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-wishlist',
  imports: [],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {

  service=inject(Service)
  router=inject(Router)
    navigateTo(id:number){
    this.router.navigate(['',id])

  }
}
