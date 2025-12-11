// O papel do guard é proteger rotas que precisam de um papel específico do usuário
import { inject, Inject } from "@angular/core";
import { CanActivateFn, Router, ActivatedRouteSnapshot } from "@angular/router";
/* CanActivateFn é uma função que define se uma rota pode ser ativada ou não
ActivatedRouteSnapshot representa o estado da rota em um determinado momento no tempo */
import { AuthService, UserRole } from "../auth/auth.service";

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const roleNeeded = route.data['role']; // Pega o papel necessário para acessar a rota a partir dos dados da rota
  const user = auth.user();
  if (user && user.role === roleNeeded) return true; // Verifica se o usuário está autenticado e se o papel do usuário corresponde ao papel necessário
  router.navigate(['/login']);
  return false;
};




