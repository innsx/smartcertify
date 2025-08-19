import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  imports: [
    CommonModule,
    FormsModule, 
    ReactiveFormsModule
  ],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.css'
})
export class ContactUsComponent implements OnInit {
  contactForm!: FormGroup;
  userId: number = 0;  

  //creating signal fields
  initialSignalStatus: boolean = false;
  formValiditySignal = signal(this.initialSignalStatus);

  initialMessage: string = '';
  errorMessageSignal = signal(this.initialMessage);

  initialFieldErrorObject: any = {};
  fieldErrorsSignal = signal<Record<string, string>>(this.initialFieldErrorObject);

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', 
              [
                Validators.required, 
                Validators.email
              ]
             ],
      subject: ['', Validators.required],
      message: ['', Validators.required]
    })

      this.contactForm.statusChanges.subscribe({
        next: (status) => {
        this.formValiditySignal.set(status == 'VALID');
      }
    })
  }



  ngOnInit(): void {
    
  }

  triggerError() {
    throw new Error('this is a simulated error');
  }

  onSubmit() {
    if (this.contactForm.valid){

    }
  }
}
