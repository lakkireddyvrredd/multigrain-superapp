import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable()
export class ApiService {
  constructor(private http: HttpClient) {}
  get(path: string){ return this.http.get(environment.apiUrl + path); }
  post(path: string, body: any){ return this.http.post(environment.apiUrl + path, body); }
  put(path: string, body: any){ return this.http.put(environment.apiUrl + path, body); }
  delete(path: string){ return this.http.delete(environment.apiUrl + path); }
}
