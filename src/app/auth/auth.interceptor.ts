// O papel do interceptor é adicionar o token JWT a cada requisição HTTP feita pelo aplicativo Angular
import { HttpInterceptor, HttpInterceptorFn } from "@angular/common/http";

const STORAGE_KEY = 'auth_user';

export const authInterceptor: HttpInterceptorFn = (req, res) => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const auth = JSON.parse(raw) as { token?: string };
      if (auth?.token) {
        req = req.clone({
          setHeaders: { Authorization: `Bearer ${auth.token}` }
        });
      }
    }
  } catch {}
  return res(req);
};







