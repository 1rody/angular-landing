import { Component } from '@angular/core';
import { ANNOUNCEMENTS } from '../../../../data/announcements';

@Component({
  selector: 'app-showcase',
  
  templateUrl: './showcase.html',
})
export class Showcase {
 announcements = ANNOUNCEMENTS;
}