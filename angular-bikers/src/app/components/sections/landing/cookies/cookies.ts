import { Component, signal } from '@angular/core';

//todo ts e criado para o import
@Component({
  selector: 'app-cookies',        // nome da tag 
  templateUrl: './cookies.html',  // liga o .html
})

export class Cookies {
  visible = signal(localStorage.getItem('cookies') === null);

  response(choice: 'aceito' | 'recusado') {
    localStorage.setItem('cookies', choice);
    this.visible.set(false);
  }
}