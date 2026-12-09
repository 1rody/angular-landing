
import { Component } from '@angular/core';
import { ANNOUNCEMENTS } from '../../../data/announcements';

//todo ts e criado para o import
@Component({
  selector: 'app-navbar',        // nome da tag 
  templateUrl: './navbar.html',  // liga o .html
})

export class Navbar {
     announcements = ANNOUNCEMENTS;
}