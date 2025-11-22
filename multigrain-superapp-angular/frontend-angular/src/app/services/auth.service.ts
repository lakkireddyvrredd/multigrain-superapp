import { Injectable } from '@angular/core';

@Injectable()
export class AuthService {
  tokenKey = 'mg_token';
  setToken(t: string){ localStorage.setItem(this.tokenKey, t); }
  getToken(){ return localStorage.getItem(this.tokenKey); }
  isLogged(){ return !!this.getToken(); }
  logout(){ localStorage.removeItem(this.tokenKey); }
}
