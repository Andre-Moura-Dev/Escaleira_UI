import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { ToggleThemeComponent } from '../toggle-theme/toggle-theme.component';
import { AuthServiceService } from '../../services/auth/auth-service.service';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-session-controls',
  standalone: true,
  imports: [ToggleThemeComponent],
  templateUrl: './session-controls.component.html'
})
export class SessionControlsComponent implements OnInit {
  private authService = inject(AuthServiceService);
  private usuarioService = inject(UsuarioService);
  private toastr = inject(ToastrService);

  readonly nomeUsuario = signal('Carregando perfil...');
  readonly tipoUsuario = computed(() => {
    const tipo = this.authService.tipoUsuario();
    return tipo === 'ADMINISTRADOR'
      ? 'Administrador'
      : tipo === 'VISITANTE'
        ? 'Visitante'
        : 'Não identificado';
  });
  readonly contadorSessao = computed(() => {
    const segundos = this.authService.segundosRestantes();
    if (segundos === null) {
      return 'Indisponível';
    }

    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segundosRestantes = segundos % 60;
    return [horas, minutos, segundosRestantes]
      .map(valor => valor.toString().padStart(2, '0'))
      .join(':');
  });
  readonly atualizandoSessao = signal(false);

  ngOnInit(): void {
    const idUsuario = this.authService.perfil()?.idUsuario;
    if (idUsuario === undefined) {
      this.nomeUsuario.set('Perfil não identificado');
      return;
    }

    this.usuarioService.getPorId(idUsuario).subscribe({
      next: usuario => {
        const nome = usuario?.nome?.trim();
        if (nome) {
          this.nomeUsuario.set(nome);
          return;
        }

        this.nomeUsuario.set('Nome indisponível');
        this.toastr.error('O perfil recebido não contém um nome.', 'Perfil indisponível');
      },
      error: () => {
        this.nomeUsuario.set('Nome indisponível');
        this.toastr.error('Não foi possível carregar o nome do usuário.', 'Erro ao carregar perfil');
      }
    });
  }

  atualizarSessao(): void {
    if (!this.authService.isLogged() || this.atualizandoSessao()) {
      return;
    }

    this.atualizandoSessao.set(true);
    this.authService.renovarSessao().pipe(
      finalize(() => this.atualizandoSessao.set(false))
    ).subscribe({
      next: () => this.toastr.success('Sua sessão foi atualizada.', 'Sessão ativa'),
      error: (error: HttpErrorResponse) => {
        const sessaoExpirada = error.status === 401 || error.status === 403;
        const mensagem = error.status === 0
          ? 'Não foi possível conectar à API.'
          : sessaoExpirada
            ? `O servidor recusou o refresh token (HTTP ${error.status}). Entre novamente.`
            : `A API respondeu com HTTP ${error.status}.`;

        this.toastr.error(mensagem, 'Falha ao atualizar sessão');

        if (sessaoExpirada) {
          this.authService.encerrarSessao();
        }
      }
    });
  }
}
