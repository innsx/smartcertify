import { CoursesService } from './../../services/courses.service';
import { Component, OnInit } from '@angular/core';
import { Course } from '../../models/course';
import { CommonModule } from '@angular/common';
import { TechFilterComponent } from '../tech-filter/tech-filter.component';

@Component({
  selector: 'app-courses',
  imports: [CommonModule, TechFilterComponent],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent implements OnInit {

  courses: Course[] = [];

    imageList = [
    {name: 'Angular', image: '../../../assets/technologies/angular.svg'},
    {name: 'React', image: '../../../assets/technologies/react.svg'},
    {name: 'Azure', image: '../../../assets/technologies/azure.svg'},
    {name: 'Net Core', image: '../../../assets/technologies/dotnet-core.svg'},
    {name: 'JavaScript', image: '../../../assets/technologies/javascript.svg'},
    {name: 'Java', image: '../../../assets/technologies/java.svg'},
    {name: 'SQL', image: '../../../assets/technologies/sql.svg'},
    {name: 'React Native', image: '../../../assets/technologies/react-native.svg'},
    {name: 'AWS', image: '../../../assets/technologies/aws.svg'},
    {name: 'Docker', image: '../../../assets/technologies/docker.svg'}
  ];

  technologySelected: string = '';

  filteredCourses: Course[] = [];

  constructor(private courseService: CoursesService) {
   

  constructor(private courseService: CoursesService) {   
  }
  
  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses() {
    this.courseService.getCourses().subscribe(courses => this.courses = courses);
  }

  onTechSelected(techName: string): void {
    console.log(`${techName} selected`);
    this.technologySelected = techName;

    this.applyFilter();
  }

  applyFilter() {
    let filteredItem = this.courses.filter(course => course.title.toLocaleLowerCase().startsWith(this.technologySelected.toLocaleLowerCase())      
    );

    this.filteredCourses = filteredItem;
  }

}

