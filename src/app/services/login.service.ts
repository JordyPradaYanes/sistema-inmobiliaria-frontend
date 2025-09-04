import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { LoginCredentials, LoginResponse } from '../interfaces/auth.interface';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private baseUrl = 'http://localhost:8080/api/auth';
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    // Verificar si hay un usuario guardado al inicializar el servicio
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUserSubject.next(JSON.parse(savedUser));
    }
  }

  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await this.http.post<LoginResponse>(`${this.baseUrl}/login`, credentials).toPromise();
      
      if (response && response.success) {
        // Guardar información del usuario y token
        localStorage.setItem('currentUser', JSON.stringify(response.user));
        localStorage.setItem('authToken', response.token ?? '');
        this.currentUserSubject.next(response.user);
        return response;
      } else {
        throw new Error(response?.message || 'LOGIN_FAILED');
      }
    } catch (error: any) {
      console.error('Error en login service:', error);
      if (error.error && error.error.message) {
        throw new Error(error.error.message);
      }
      throw error;
    }
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): any {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  isLoggedIn(): boolean {
    return !!this.getToken() && !!this.getCurrentUser();
  }

  // Método para crear usuario de prueba
  createTestUser(): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}/create-test-user`, {});
  }
}