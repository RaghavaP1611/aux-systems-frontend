import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';

const API_BASE = 'http://localhost:8000'; // FastAPI backend URL

// ---- Types that match our FastAPI API ----

export interface SignupRequest {
  email: string;
  full_name?: string | null;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string; // "bearer"
}

export interface AuthUser {
  id: number;
  email: string;
  full_name: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private readonly TOKEN_KEY = 'aux_jwt_token';

  // ---- SIGNUP ----
  signup(payload: SignupRequest): Observable<any> {
    return this.http.post(`${API_BASE}/auth/signup`, payload);
  }

  // ---- LOGIN ----
  login(payload: LoginRequest): Observable<void> {
    return this.http
      .post<TokenResponse>(`${API_BASE}/auth/login`, payload)
      .pipe(
        tap((res) => {
          // store JWT for later
          localStorage.setItem(this.TOKEN_KEY, res.access_token);
        }),
        // we don't need to expose the token to components,
        // just signal completion
        map(() => void 0)
      );
  }

  // ---- LOGOUT ----
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  // ---- TOKEN HELPERS ----
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // ---- CURRENT USER (/auth/me) ----
  getCurrentUser(): Observable<AuthUser> {
  const token = this.getToken();

  if (!token) {
    // In a real app you might throw or return an error observable.
    // For now, this will still call the backend and likely get 401.
    console.warn('No JWT token found when calling getCurrentUser()');
  }

  const headers = token 
  ? new HttpHeaders({ Authorization: `Bearer ${token}`,}): undefined;

  return this.http.get<AuthUser>(`${API_BASE}/auth/me`, { headers });
}

}
