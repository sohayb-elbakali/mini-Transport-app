import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: true
})
export class Login {
  username = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    // Hardcoded credentials check
    if (this.username === 'admin' && this.password === 'admin') {
      // Create a mock user session
      const mockUser = { id: 1, username: 'admin', role: 'admin' };
      this.authService.setSession(mockUser);
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage = 'Invalid credentials. Use admin/admin';
    }
  }
}
