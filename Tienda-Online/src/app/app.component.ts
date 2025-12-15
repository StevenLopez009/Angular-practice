import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { LoginService } from './login.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Tienda Online';

  constructor(private loginService: LoginService, private router: Router) { }

  login() {
    this.router.navigate(['/login']);
  }

  isAutenticado() {
    return this.loginService.isAuthenticated();
  }

  salir() {
    this.loginService.logout();
  }

}
