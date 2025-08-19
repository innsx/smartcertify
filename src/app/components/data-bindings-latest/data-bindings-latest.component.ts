import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-bindings-latest',
  imports: [FormsModule, CommonModule],
  templateUrl: './data-bindings-latest.component.html',
  styleUrl: './data-bindings-latest.component.css',
})
export class DataBindingsLatestComponent {
  appName = 'SmartCertify';
  username: string | null = null;
  isWelcomeVisible = true;
  noWelcome: any;

  logoUrl =
    'https://smartlearnbykarthik.azurewebsites.net/assets/android-chrome-512x512.png';
  appDescription = 'An amazing platform to test and certify your knowledge.';

  toggleWelcome() {
    this.isWelcomeVisible = !this.isWelcomeVisible;
  }

  //Array of objects with using *ngFor to loop thru
  technologies = ['Angular', '.NET Core', 'C#', 'Azure', 'React'];

  // Event Binding
  clickCounter = 0;

  incrementCounter() {
    this.clickCounter++;
  }

  // Attribute Directives: ngClass and ngStyle
  isHighlighted = false;

  getClass() {
    return this.isHighlighted ? 'text-primary' : 'text-secondary';
  }

  getStyle() {
    return this.isHighlighted
      ? { fontWeight: 'bold', fontSize: '24px' }
      : { fontWeight: 'normal', fontSize: '20px' };
  }

  toggleHighlight() {
    this.isHighlighted = !this.isHighlighted;
  }
}
