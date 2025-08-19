import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Subject, filter, takeUntil } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,   //needed for Directives @ngIf, @ngFor, @ngClass, @ngStyle
    FormsModule,    //needed for Forms ngModel -- Reactive forms & template-driven forms
    RouterModule    //needed for routings
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

    profilePictureUrl = '';


      
    editProfile() {
    // let editProfileFlowRequest: RedirectRequest | PopupRequest = {
    //   authority: b2cPolicies.authorities.editProfile.authority,
    //   scopes: [],
    // };

    // this.login(editProfileFlowRequest);
  }
}

