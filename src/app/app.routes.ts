import { Routes } from '@angular/router';
import { Movielist } from './components/movielist/movielist';
import { Moviecard } from './components/moviecard/moviecard';
import { Wishlist } from './components/wishlist/wishlist';

export const routes: Routes = [
    {path:'', component:Movielist},
    {path:'wishlist' , component:Wishlist},
    {path:':id',component:Moviecard},
    {path:'**', component:Movielist}

];
