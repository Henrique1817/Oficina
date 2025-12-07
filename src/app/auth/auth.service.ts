import { Injectable, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs"; // RxJS é fraemework

export type UserRole = 'manager' | 'mechanic';
export interface AuthUser {
  email: string;
  role: UserRole; // Define o papel do usuário como 'manager' ou 'mechanic'
}

const STORAGE_KEY = 'auth_user';
const API_URL = 'http://localhost:3000/auth/login';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}
  user = signal<AuthUser | null>(this.load()); 

  async login(email: string, password: string): Promise<UserRole> {
    const auth = await firstValueFrom(
      this.http.post<AuthUser>(`${API_URL}/auth/login`, { email, password })
    );
    this.user.set(auth);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    return auth.role;
  }

  logout(): void {
    this.user.set(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  private resolveRole(email: string, _password?: string): UserRole {
    const lower = email.toLowerCase();
    if (lower.endsWith('@manager.com')) {
      return 'manager';
    }
    if (lower.endsWith('@mecanico.com')) {
      return 'mechanic';
    }
    throw new Error('Email com domínio desconhecido');
  }

  private load(): AuthUser | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) as AuthUser : null;
  }

}
