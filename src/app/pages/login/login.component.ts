import { isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthServiceService } from '../../services/auth/auth-service.service';
import { SharedModule } from '../../shared/shared.module';
import { InputComponent } from '../../components/input/input.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, SharedModule, RouterLink, InputComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private platformId = inject(PLATFORM_ID);
  showPassword = false;
  isSubmitting = false;
  readonly lembrarUsuario = new FormControl(false, { nonNullable: true });
  readonly googleLoginDisponivel = Boolean(environment.googleAuthUrl);

  formLogin = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    senha: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    })
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService,
    private authService: AuthServiceService
  ) {
    if (isPlatformBrowser(this.platformId)) {
      const emailLembrado = localStorage.getItem('escaleira_usuario_lembrado');
      if (emailLembrado) {
        this.formLogin.controls.email.setValue(emailLembrado);
        this.lembrarUsuario.setValue(true);
      }
    }
  }

  fazerLogin() {
    if (this.isSubmitting) {
      return;
    }

    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      this.toastr.error(this.mensagemValidacao(), 'Verifique seus dados');
      return;
    }

    const { email, senha } = this.formLogin.getRawValue();
    this.isSubmitting = true;

    this.authService.login({ email: email.trim(), senha }).pipe(
      finalize(() => {
        this.isSubmitting = false;
      })
    ).subscribe({
      next: () => {
        if (isPlatformBrowser(this.platformId)) {
          if (this.lembrarUsuario.value) {
            localStorage.setItem('escaleira_usuario_lembrado', email.trim());
          } else {
            localStorage.removeItem('escaleira_usuario_lembrado');
          }
        }

        this.toastr.success('Login realizado com sucesso!');
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        const destino = returnUrl?.startsWith('/') && !returnUrl.startsWith('//')
          ? returnUrl
          : '/home';
        void this.router.navigateByUrl(destino);
      },
      error: (err) => {
        if (err.status === 401 || err.status === 403) {
          this.toastr.error('E-mail ou senha incorretos!');
        } else if (err.status === 500) {
          this.toastr.error('Não foi possível conectar ao servidor.');
        } else {
          this.toastr.error('Ocorreu um erro inesperado ao realizar o login.');
        }
      }
    });
  }

  private mensagemValidacao(): string {
    const email = this.formLogin.controls.email;
    const senha = this.formLogin.controls.senha;

    if (!email.value.trim() && !senha.value) {
      return 'Informe seu e-mail e sua senha.';
    }
    if (!email.value.trim()) {
      return 'Informe seu e-mail.';
    }
    if (email.hasError('email')) {
      return 'Digite um e-mail válido.';
    }
    if (!senha.value) {
      return 'Informe sua senha.';
    }

    return 'Confira os dados informados e tente novamente.';
  }

  fazerLoginGoogle(): void {
    if (environment.googleAuthUrl) {
      window.location.assign(environment.googleAuthUrl);
    }
  }
}
