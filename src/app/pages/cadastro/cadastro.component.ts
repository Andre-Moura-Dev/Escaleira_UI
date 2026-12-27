import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs';
import { InputComponent } from '../../components/input/input.component';
import { UsuarioService } from '../../services/usuario.service';
import { SharedModule } from '../../shared/shared.module';

function validarSenhasIguais(controle: AbstractControl): ValidationErrors | null {
  const senha = controle.get('senha')?.value;
  const confirmarSenha = controle.get('confirmarSenha')?.value;
  return confirmarSenha && senha !== confirmarSenha ? { senhasDiferentes: true } : null;
}

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, SharedModule, InputComponent],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})
export class CadastroComponent {
  isSubmitting = false;

  readonly formCadastro = new FormGroup({
    nome: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)]
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    senha: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8)]
    }),
    confirmarSenha: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  }, { validators: validarSenhasIguais });

  constructor(
    private usuarioService: UsuarioService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  criarConta(): void {
    if (this.formCadastro.invalid || this.isSubmitting) {
      this.formCadastro.markAllAsTouched();
      return;
    }

    const { nome, email, senha } = this.formCadastro.getRawValue();
    this.isSubmitting = true;

    this.usuarioService.postUsuarios({
      nome: nome.trim(),
      email: email.trim(),
      senha,
      ativo: true,
      tipoUsuario: 'VISITANTE'
    }).pipe(
      finalize(() => this.isSubmitting = false)
    ).subscribe({
      next: () => {
        this.toastr.success('Conta criada. Você já pode entrar.', 'Cadastro concluído');
        void this.router.navigate(['/login']);
      },
      error: (error) => {
        if (error.status === 409) {
          this.toastr.error('Este e-mail já está cadastrado.', 'Não foi possível criar a conta');
        } else if (error.status === 400) {
          this.toastr.error('Confira os dados informados e tente novamente.', 'Dados inválidos');
        } else {
          this.toastr.error('Não foi possível criar sua conta agora.', 'Erro no cadastro');
        }
      }
    });
  }
}
