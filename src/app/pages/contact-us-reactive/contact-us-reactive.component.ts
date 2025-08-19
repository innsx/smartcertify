import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact-us-reactive',
  imports: [
    CommonModule,
    FormsModule, 
    ReactiveFormsModule
  ],
  templateUrl: './contact-us-reactive.component.html',
  styleUrl: './contact-us-reactive.component.css'
})
export class ContactUsReactiveComponent {

  contactForm!: FormGroup;
  userId: number = 0;  

  //creating signal fields
  initialFormValidityStatus: boolean = false;
  formValiditySignal = signal(this.initialFormValidityStatus);

  initialMessage: string = '';
  errorMessageSignal = signal(this.initialMessage);

  initialFieldErrorObject: any = {};
  fieldErrorsSignal = signal<Record<string, string>>(this.initialFieldErrorObject);

  objectValues = Object.values; // Utility to iterate over object values in the template

  constructor(private fb: FormBuilder, private contactService: ContactService) {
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
    
    // Subscribe to form-level status changes
    this.contactForm.statusChanges.subscribe({
        next: (status) => {
        this.formValiditySignal.set(this.contactForm.valid);
      }
    })

        
    // Subscribe to individual control changes
    Object.keys(this.contactForm.controls).forEach((field) => {
      const control = this.contactForm.get(field);
      control?.statusChanges.subscribe(() => this.updateFieldErrors());
    });

  }

  
  // Update field-specific errors dynamically
  updateFieldErrors() {
    const errors: Record<string, string> = {};

    Object.keys(this.contactForm.controls).forEach((field) => {
      // debugger;

      const control = this.contactForm.get(field);
      
      if (control?.touched || control?.dirty) {
        // Update specific field errors
        if (control?.hasError('required')) {
          errors[field] = `${field} is required.`;
        } else if (control?.hasError('email')) {
          errors[field] = `Invalid email address.`;
        }
      }
    });
    this.fieldErrorsSignal.set(errors); // Update the signal with the current errors
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.contactService.sendMessage(this.contactForm.value).subscribe({
        next: () => {
          this.contactForm.reset();
          this.errorMessageSignal.set(''); // Clear general errors
          this.fieldErrorsSignal.set({}); // Clear field-specific errors
        },
        error: (error: HttpErrorResponse) => {
          if (error.status === 404) {
            this.errorMessageSignal.set('The requested resource was not found.');
          } else if (error.status === 400) {
            this.errorMessageSignal.set('Bad request. Please check your inputs.');
          } else {
            this.errorMessageSignal.set('An error occurred. Please try again later.');
          }
        },
      });
    } else {
      this.updateFieldErrors(); // Show errors on form submission if invalid
    }
  }

}
