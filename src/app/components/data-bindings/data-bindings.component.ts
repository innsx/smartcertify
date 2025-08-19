import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-bindings',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './data-bindings.component.html',
  styleUrl: './data-bindings.component.css'
})
export class DataBindingsComponent {

  //Interpolation examples with fields
  firstName: string = 'Jon';
  lastName: string = 'Doe';
  itemCount: number = 10;
  price: number = 50;
  quantity: number = 3;
  buttonTitle: string = 'Click Me!';

  //Property Bindings
  isDisabled: boolean = false;
  imageUrl: string = 'https://smartlearnbykarthik.azurewebsites.net/assets/android-chrome-512x512.png';
  isActive: boolean = true;


  //Event Binding examples
  inputMessage: string = '';
  message: string = '';

  //Tw0-ways bindings examples
  username: string = 'Learn Smart Coding';
  isChecked: boolean = true;
  isSelectedOption: string = 'option1'

  clickMessage: string = '';
  eventClickMessage: string = '';

  //Event Handlers examples
  onButtonClick() {
    this.clickMessage = 'Button is clicked and Disabled!';
    this.isDisabled = true;
    this.buttonTitle = 'Button is Disabled!'
  
  }

  onEventButtonClick(){
    this.eventClickMessage = 'You click me!'
  }

  onInput(event: any) {
    this.inputMessage = event.target.value;
  }

  onMouseOver() {
    this.message = 'Mouse is over!'
  }

  onMouseLeave() {
    this.message = 'Mouse left the element!'
  }
}
