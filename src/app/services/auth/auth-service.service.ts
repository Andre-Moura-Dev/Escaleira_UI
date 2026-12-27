import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, finalize, firstValueFrom, of, shareReplay, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginRequest } from '../../models/login/LoginRequest';
import { LoginResponse, TipoUsuario } from '../../models/login/LoginResponse';
import { RefreshToken } from '../../models/login/RefreshToken';
import { isPlatformBrowser } from '@angular/common';

interface Perfil {
  idUsuario: number;
  tipoUsuario: TipoUsuario;
}
// (evita uma chamada /refresh com erro para quem nunca fez login).
const FLAG_SESSAO = 'escaleira_sessao';
const CHAVE_REFRESH_TOKEN = 'escaleira_refresh_token';

// Tokens antigos no localStorage são apagados para não reaproveitar credenciais do fluxo anterior.
const CHAVES_ANTIGAS = ['escaleira_token', 'escaleira_refresh_token', 'escaleira_profile', 'token', 'refreshToken'];

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  private http = inject(HttpClient);
  private router = inject(Router);

  private navegador = isPlatformBrowser(inject(PLATFORM_ID));

  // Backend: /api/auth/login | /refresh | /logout  (apiUrl deve terminar em /api)
  private api = `${environment.apiUrl}/auth`;

  // O access token fica na memória; o refresh token é isolado à aba via sessionStorage.
  private accessTokenMemoria: string | null = null;
  private refreshTokenMemoria: string | null = null;

  private _perfil = signal<Perfil | null>(null);
  private _segundosRestantes = signal<number | null>(null);

  readonly perfil = this._perfil.asReadonly();
  readonly segundosRestantes = this._segundosRestantes.asReadonly();
  readonly isLogged = computed(() => this._perfil() !== null);
  readonly tipoUsuario = computed(() => this._perfil()?.tipoUsuario ?? null);
  readonly isAdmin = computed(() => this._perfil()?.tipoUsuario === 'ADMINISTRADOR');
  readonly isVisitante = computed(() => this._perfil()?.tipoUsuario === 'VISITANTE');

  // Várias requisições com 401 ao mesmo tempo geram UM único refresh (o refresh token é de uso único)
  private renovacao$?: Observable<LoginResponse>;
  private inicializacaoSessao?: Promise<void>;
  private contadorToken?: ReturnType<typeof setInterval>;

  constructor() {
    if (this.navegador) {
      CHAVES_ANTIGAS.forEach(chave => localStorage.removeItem(chave));
    }
  }

  // Restaura a sessão sob demanda, sem bloquear a inicialização do app.
  async iniciarSessao(): Promise<void> {
    if (!this.navegador) {
      return;
    }

    if (!this.inicializacaoSessao) {
      this.inicializacaoSessao = this.restaurarSessao();
    }

    return this.inicializacaoSessao;
  }

  private async restaurarSessao(): Promise<void> {
    if (
      sessionStorage.getItem(FLAG_SESSAO) !== '1' &&
      localStorage.getItem(FLAG_SESSAO) !== '1'
    ) {
      return;
    }

    try {
      await firstValueFrom(this.renovarSessao());
    } catch {
      this.limparSessao();
    }
  }

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.api}/login`, request, { withCredentials: true })
      .pipe(tap(resposta => this.salvarSessao(resposta)));
  }

  logout(): void {
    // Revoga os tokens no backend e apaga o cookie; mesmo se falhar, a sessão local é encerrada
    this.http
      .post<void>(`${this.api}/logout`, this.corpoRefreshToken(), { withCredentials: true })
      .pipe(catchError(() => of(null)))
      .subscribe();

    this.encerrarSessao();
  }

  // Usado pelo interceptor quando o refresh falha: limpa tudo e manda para o login
  encerrarSessao(): void {
    this.limparSessao();
    this.router.navigate(['/login']);
  }

  renovarSessao(): Observable<LoginResponse> {
    if (!this.renovacao$) {
      this.renovacao$ = this.http
        .post<LoginResponse>(`${this.api}/refresh`, this.corpoRefreshToken(), { withCredentials: true })
        .pipe(
          tap(resposta => this.salvarSessao(resposta)),
          finalize(() => (this.renovacao$ = undefined)),
          shareReplay(1)
        );
    }

    return this.renovacao$;
  }

  accessToken(): string | null {
    return this.accessTokenMemoria;
  }

  hasRole(...roles: TipoUsuario[]): boolean {
    const tipo = this.tipoUsuario();
    return tipo !== null && roles.includes(tipo);
  }

  private salvarSessao(resposta: LoginResponse): void {
    this.accessTokenMemoria = resposta.accessToken;
    this._perfil.set({ idUsuario: resposta.idUsuario, tipoUsuario: resposta.tipoUsuario });
    if (this.navegador) {
      if (resposta.refreshToken) {
        this.refreshTokenMemoria = resposta.refreshToken;
        sessionStorage.setItem(CHAVE_REFRESH_TOKEN, resposta.refreshToken);
      }
      sessionStorage.setItem(FLAG_SESSAO, '1');
      localStorage.removeItem(FLAG_SESSAO);
    }

    this.iniciarContadorToken(resposta.accessToken);
  }

  private limparSessao(): void {
    this.accessTokenMemoria = null;
    this.refreshTokenMemoria = null;
    this._perfil.set(null);
    this._segundosRestantes.set(null);
    if (this.contadorToken !== undefined) {
      clearInterval(this.contadorToken);
      this.contadorToken = undefined;
    }
    if (this.navegador) {
      sessionStorage.removeItem(CHAVE_REFRESH_TOKEN);
      sessionStorage.removeItem(FLAG_SESSAO);
      localStorage.removeItem(FLAG_SESSAO);
    }
  }

  private corpoRefreshToken(): RefreshToken | Record<string, never> {
    const refreshToken = this.refreshTokenMemoria ??
      (this.navegador ? sessionStorage.getItem(CHAVE_REFRESH_TOKEN) : null);
    return refreshToken ? { refreshToken } : {};
  }

  private iniciarContadorToken(accessToken: string): void {
    if (this.contadorToken !== undefined) {
      clearInterval(this.contadorToken);
      this.contadorToken = undefined;
    }

    if (!this.navegador) {
      this._segundosRestantes.set(null);
      return;
    }

    const expiraEm = this.obterExpiracaoToken(accessToken);
    if (expiraEm === null) {
      this._segundosRestantes.set(null);
      return;
    }

    const atualizar = () => {
      const segundos = Math.max(0, Math.ceil((expiraEm - Date.now()) / 1000));
      this._segundosRestantes.set(segundos);

      if (segundos === 0 && this.contadorToken !== undefined) {
        clearInterval(this.contadorToken);
        this.contadorToken = undefined;
      }
    };

    atualizar();
    if (this._segundosRestantes() !== 0) {
      this.contadorToken = setInterval(atualizar, 1000);
    }
  }

  private obterExpiracaoToken(accessToken: string): number | null {
    const payload = accessToken.split('.')[1];
    if (!payload) {
      return null;
    }

    try {
      const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
      const bytes = Uint8Array.from(atob(padded), caractere => caractere.charCodeAt(0));
      const conteudo = JSON.parse(new TextDecoder().decode(bytes)) as { exp?: unknown };
      return typeof conteudo.exp === 'number' && Number.isFinite(conteudo.exp)
        ? conteudo.exp * 1000
        : null;
    } catch {
      return null;
    }
  }
}