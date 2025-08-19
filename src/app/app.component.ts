import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AboutComponent } from "./pages/about/about.component";
import { HeaderComponent } from "./pages/header/header.component";
import { FooterComponent } from "./pages/footer/footer.component";
import { HomeComponent } from './components/home/home.component';
import { DataBindingsComponent } from "./components/data-bindings/data-bindings.component";
import { DataBindingsLatestComponent } from "./components/data-bindings-latest/data-bindings-latest.component";

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    // HomeComponent, 
    FooterComponent,
    // DataBindingsComponent,
    // DataBindingsLatestComponent
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'SmartCertify';
}
