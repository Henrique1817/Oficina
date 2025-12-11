import { Component, inject } from "@angular/core"; // Component e inject servem para criar componentes e injetar dependências
import { CommonModule } from "@angular/common"; // CommonModule é um módulo que contém diretivas comuns do Angular
import { Router } from "@angular/router"; // Router é usado para navegação entre rotas
import { AuthService } from "../auth/auth.service"; // AuthService é um serviço personalizado para autenticação
import { FormsModule } from "@angular/forms"; // FormsModule é um módulo que contém diretivas para formulários

// o @ significa que é um decorator, que adiciona metadados à classe
@Component({
  selector: 'app-login', // selector é o nome do componente que será usado no HTML
  standalone: true, // standalone significa que o componente pode ser usado sem a necessidade de um módulo
  imports: [CommonModule, FormsModule], // imports são os módulos que o componente usa
  template: `
    <main class="login-shell">
      <video class="bg-video" autoplay muted loop playsinline>
        <source src="/login_video.mp4" type="video/mp4" />
      </video>
      <div class="overlay"></div>

      <section class="panel">
        <header class="panel__header">
          <h1>Controle sua oficina</h1>
        </header>

        <form (ngSubmit)="submit()" #f="ngForm" class="form">
          <div class="field">
            <label>Email</label>
            <div class="input" [class.invalid]="f.submitted && !email">
              <input type="email" name="email" [(ngModel)]="email" required placeholder="seu@email.com" />
            </div>
          </div>

          <div class="field">
            <label>Senha</label>
            <div class="input" [class.invalid]="f.submitted && !password">
              <input type="password" name="password" [(ngModel)]="password" required placeholder="••••••••" />
            </div>
          </div>

          <div class="actions">
            <button class="btn btn--primary" type="submit" [disabled]="f.invalid">Entrar</button>
          </div>
        </form>

      </section>
      </main>
      `,
    styleUrls: ['../decorator/login.component.scss']
})

export class LoginComponent {
  email = '';
  password = '';
  private auth = inject(AuthService);
  private router = inject(Router);

  async submit() {
    try {
      const role = await this.auth.login(this.email, this.password);
      this.router.navigate([role === 'manager' ? '/manager' : '/mechanic']);
    } catch (e: any) {
      const msg = e?.error?.message || e?.message || 'Email ou senha inválidos';
      alert(msg);
      console.error('Login error:', e);
    }
  }
}






