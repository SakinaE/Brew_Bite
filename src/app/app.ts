import { Component, signal } from '@angular/core';
import { NgStyle, NgClass } from '@angular/common';

@Component({
  imports: [NgStyle, NgClass],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  protected readonly title = signal('Brew_Bite');

  cafeName = 'Brew & Bite Cafe';

  // ngStyle
  textColor = 'blue';
  fontSize = '40px';

  // ngClass
  isAvailable = true;
}