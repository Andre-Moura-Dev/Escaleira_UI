import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../environments/environment';
import { AuthServiceService } from '../services/auth-service.service';
import { authInterceptor } from './authInterceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;
  let auth: AuthServiceService;

  beforeEach(() => {
    localStorage.removeItem('escaleira_sessao');
    sessionStorage.removeItem('escaleira_sessao');
    sessionStorage.removeItem('escaleira_refresh_token');
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: ToastrService, useValue: { error: jasmine.createSpy('error') } }
      ]
    });

    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthServiceService);
  });

  afterEach(() => {
    httpTesting.verify();
    localStorage.removeItem('escaleira_sessao');
    sessionStorage.removeItem('escaleira_sessao');
    sessionStorage.removeItem('escaleira_refresh_token');
  });

  function login(accessToken: string): void {
    auth.login({ email: 'usuario@exemplo.com', senha: 'senha' }).subscribe();
    httpTesting.expectOne(`${environment.apiUrl}/auth/login`).flush({
      accessToken,
      refreshToken: 'refresh-token',
      idUsuario: 1,
      tipoUsuario: 'ADMINISTRADOR'
    });
  }

  it('sends the access token to protected API requests', () => {
    login('access-token');

    http.get(`${environment.apiUrl}/usuarios/1`).subscribe();
    const request = httpTesting.expectOne(`${environment.apiUrl}/usuarios/1`);

    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token');
    expect(request.request.withCredentials).toBeFalse();
    request.flush({});
  });

  it('sends the stored refresh token after a protected request returns 401', () => {
    login('expired-access-token');

    http.get(`${environment.apiUrl}/usuarios/1`).subscribe();
    const originalRequest = httpTesting.expectOne(`${environment.apiUrl}/usuarios/1`);
    originalRequest.flush({}, { status: 401, statusText: 'Unauthorized' });

    const refreshRequest = httpTesting.expectOne(`${environment.apiUrl}/auth/refresh`);
    expect(refreshRequest.request.withCredentials).toBeTrue();
    expect(refreshRequest.request.body).toEqual({ refreshToken: 'refresh-token' });
    expect(refreshRequest.request.headers.has('Authorization')).toBeFalse();
    refreshRequest.flush({
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
      idUsuario: 1,
      tipoUsuario: 'ADMINISTRADOR'
    });

    const retryRequest = httpTesting.expectOne(`${environment.apiUrl}/usuarios/1`);
    expect(retryRequest.request.headers.get('Authorization')).toBe('Bearer new-access-token');
    retryRequest.flush({});
  });

  it('keeps the session when refresh fails due to a temporary server error', () => {
    login('expired-access-token');

    http.get(`${environment.apiUrl}/usuarios/1`).subscribe({ error: () => undefined });
    httpTesting.expectOne(`${environment.apiUrl}/usuarios/1`).flush({}, {
      status: 401,
      statusText: 'Unauthorized'
    });

    httpTesting.expectOne(`${environment.apiUrl}/auth/refresh`).flush({}, {
      status: 503,
      statusText: 'Service Unavailable'
    });

    expect(auth.isLogged()).toBeTrue();
    expect(auth.accessToken()).toBe('expired-access-token');
  });
});
