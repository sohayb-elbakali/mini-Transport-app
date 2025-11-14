import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({ providedIn: 'root' })
export class AuthService {
  api = 'http://localhost:3000/users';
  constructor(private http: HttpClient) {}
  login(username: string, password: string) {
    return this.http.get<any[]>(`${this.api}?username=${username}&password=${password}`);
  }
  setSession(user: any){ localStorage.setItem('user', JSON.stringify(user)); }
  isLoggedIn(){ return !!localStorage.getItem('user'); }
  logout(){ localStorage.removeItem('user'); }
}
