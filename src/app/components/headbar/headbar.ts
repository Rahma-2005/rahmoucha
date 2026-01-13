import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {faHeart} from '@fortawesome/free-solid-svg-icons';
import { NgStyle } from '@angular/common';
import { Service } from '../../services/service';
@Component({
  selector: 'app-headbar',
  imports: [FontAwesomeModule,NgStyle],
  templateUrl: './headbar.html',
  styleUrl: './headbar.css',
})
export class Headbar {
  faHeart=faHeart;
  router=inject(Router)
  service=inject(Service)
  navigateTo(){
    this.router.navigate(['wishlist'])
  }
  setheart(){
    if(this.service.wishlist.length){
      return{'color':'red'}
    }
    else
      return


  }

}
