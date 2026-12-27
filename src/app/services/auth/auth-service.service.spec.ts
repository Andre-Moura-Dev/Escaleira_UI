import { PLATFORM_ID } from '@angular/core';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../environments/environment';
import { AuthServiceService } from './auth-service.service';

describe('AuthServiceService', () => {
  let service: AuthServiceService;
  let http: HttpTestingController;

  function tokenComExp(exp: number): string {
    const payload = btoa(JSON.stringify({ exp }))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
    return `header.${payload}.signature`;
  }

  beforeEach(() => {
    localStorage.removeItem('escaleira_sessao');
    sessionStorage.removeItem('escaleira_sessao');
    sessionStorage.removeItem('escaleira_refresh_token');
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
  });

  afterEach(() => {
    http?.verify();
    localStorage.removeItem('escaleira_sessao');
    sessionStorage.removeItem('escaleira_sessao');
    sessionStorage.removeItem('escaleira_refresh_token');
  });

  it('should be created', () => {
    service = TestBed.inject(AuthServiceService);
    http = TestBed.inject(HttpTestingController);
    expect(service).toBeTruthy();
  });

  it('does not request a refresh token while rendering on the server', async () => {
    localStorage.setItem('escaleira_sessao', '1');
    TestBed.overrideProvider(PLATFORM_ID, { useValue: 'server' });
    service = TestBed.inject(AuthServiceService);
    http = TestBed.inject(HttpTestingController);

    await service.iniciarSessao();

    http.expectNone(`${environment.apiUrl}/auth/refresh`);
  });

  it('restores a browser session with one refresh request', async () => {
    sessionStorage.setItem('escaleira_sessao', '1');
    sessionStorage.setItem('escaleira_refresh_token', 'stored-refresh-token');
    service = TestBed.inject(AuthServiceService);
    http = TestBed.inject(HttpTestingController);

    const firstInitialization = service.iniciarSessao();
    const secondInitialization = service.iniciarSessao();
    const request = http.expectOne(`${environment.apiUrl}/auth/refresh`);

    expect(request.request.method).toBe('POST');
    expect(request.request.withCredentials).toBeTrue();
    expect(request.request.body).toEqual({ refreshToken: 'stored-refresh-token' });
    request.flush({
      accessToken: 'restored-access-token',
      refreshToken: 'refresh-token',
      idUsuario: 1,
      tipoUsuario: 'ADMINISTRADOR'
    });

    await Promise.all([firstInitialization, secondInitialization]);

    expect(service.accessToken()).toBe('restored-access-token');
  });

  it('starts the access-token countdown from its JWT expiration', () => {
    jasmine.clock().install();
    try {
      service = TestBed.inject(AuthServiceService);
      http = TestBed.inject(HttpTestingController);
      const exp = Math.floor(Date.now() / 1000) + 120;

      service.login({ email: 'usuario@exemplo.com', senha: 'senha' }).subscribe();
      http.expectOne(`${environment.apiUrl}/auth/login`).flush({
        accessToken: tokenComExp(exp),
        refreshToken: 'refresh-token',
        idUsuario: 1,
        tipoUsuario: 'ADMINISTRADOR'
      });

      expect(service.segundosRestantes()).toBe(120);
      jasmine.clock().tick(1000);
      expect(service.segundosRestantes()).toBe(119);
    } finally {
      jasmine.clock().uninstall();
    }
  });
});
