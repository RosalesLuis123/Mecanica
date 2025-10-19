import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user = { username: '', email: '', password: '' };
  message = '';
  token = '';

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit() {
    this.authService.register(this.user).subscribe({
      next: (res) => {
        this.message = res.message;
        this.token = res.token || 'No se generó token';
        if (res.token) {
          this.router.navigate(['/login']);
        }
      },
      error: (err) => {
        this.message = err.error.message || 'Error al registrar. Por favor, intenta de nuevo.';
      }
    });
  }
}