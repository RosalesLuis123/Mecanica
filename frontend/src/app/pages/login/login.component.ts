import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  user = { username: '', password: '' };
  message = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    this.authService.login(this.user).subscribe({
      next: (res: any) => {
        console.log('Respuesta del backend:', res);

        if (res.token) {
          // ✅ Guardamos token en localStorage
          localStorage.setItem('token', res.token);

          // ✅ Mostramos mensaje (opcional)
          this.message = res.message || 'Login successful';

          this.router.navigate(['/home']);
        } else {
          this.message = 'Login failed: Token no recibido';
        }
      },
      error: (err) => {
        console.error('Error de login:', err);
        this.message = err.error?.message || 'Credenciales incorrectas';
      }
    });
  }
}
