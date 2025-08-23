import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, output } from '@angular/core';

@Component({
  selector: 'app-tech-filter',
  imports: [CommonModule],
  templateUrl: './tech-filter.component.html',
  styleUrl: './tech-filter.component.css'
})
export class TechFilterComponent {

  //we declared techList to be an ANONYMOUS object with name & image properties and 
  //this ANONYMOUS object is an ARRAY
  @Input() techList: {name: string, image: string}[] = []; 

  @Output() filterCourses = new EventEmitter<string>();

  selectTechnology(tech: string) {

    this.filterCourses.emit(tech);
  }
}
