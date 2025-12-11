// O papel do guard é proteger rotas que precisam de autenticação
import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../auth/auth.service";


// guard significa "guarda" em inglês, é uma função que protege rotas
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService); // inject significa que o serviço será injetado quando o guard for executado
  const router = inject(Router);
  if (auth.user()) return true;
  router.navigateByUrl('/login');
  return false;
}




