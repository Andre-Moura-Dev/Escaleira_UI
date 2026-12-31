import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

import { HomeComponent } from './home.component';
import { WHATSAPP_HREF } from '../../components/whats-app-button/WhatsAppLink';
import { AuthServiceService } from '../../services/auth/auth-service.service';
import { UsuarioService } from '../../services/usuario.service';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let authService: jasmine.SpyObj<AuthServiceService>;
  let usuarioService: jasmine.SpyObj<UsuarioService>;
  let toastr: jasmine.SpyObj<ToastrService>;

  beforeEach(async () => {
    authService = jasmine.createSpyObj<AuthServiceService>(
      'AuthServiceService',
      ['isLogged', 'renovarSessao', 'encerrarSessao'],
      {
        perfil: signal({ idUsuario: 1, tipoUsuario: 'ADMINISTRADOR' as const }),
        tipoUsuario: signal('ADMINISTRADOR' as const),
        segundosRestantes: signal(3661)
      }
    );
    authService.isLogged.and.returnValue(true);
    authService.renovarSessao.and.returnValue(of({
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
      idUsuario: 1,
      tipoUsuario: 'ADMINISTRADOR' as const
    }));

    usuarioService = jasmine.createSpyObj<UsuarioService>('UsuarioService', ['getPorId']);
    usuarioService.getPorId.and.returnValue(of({
      idUsuario: 1,
      nome: 'Ana Silva',
      email: 'ana@example.com',
      ativo: true,
      tipoUsuario: 'ADMINISTRADOR' as const
    }));

    toastr = jasmine.createSpyObj<ToastrService>('ToastrService', ['success', 'error']);

    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        provideRouter([]),
        { provide: AuthServiceService, useValue: authService },
        { provide: UsuarioService, useValue: usuarioService },
        { provide: ToastrService, useValue: toastr }
      ]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the WhatsApp contact button and use the shared contact link', () => {
    const contactButton = fixture.nativeElement.querySelector(
      'app-whats-app-button a'
    ) as HTMLAnchorElement;

    expect(contactButton).toBeTruthy();
    expect(contactButton.href).toBe(WHATSAPP_HREF);
  });

  it('keeps home section anchors on the home route', () => {
    const homeBrand = fixture.nativeElement.querySelector(
      '.home-brand'
    ) as HTMLAnchorElement;
    const servicesButton = fixture.nativeElement.querySelector(
      '.btn-servicos'
    ) as HTMLAnchorElement;

    expect(homeBrand.getAttribute('href')).toBe('/home#inicio');
    expect(servicesButton.getAttribute('href')).toBe('/home#servicos');
  });

  it('shows the authenticated user and their role', () => {
    expect(usuarioService.getPorId).toHaveBeenCalledOnceWith(1);
    expect(fixture.nativeElement.textContent).toContain('Ana Silva');
    expect(fixture.nativeElement.textContent).toContain('Administrador');
    expect(fixture.nativeElement.textContent).toContain('01:01:01');
  });

  it('refreshes the session when the clock action is clicked', () => {
    const refreshButton = fixture.nativeElement.querySelector(
      '.session-refresh'
    ) as HTMLButtonElement;

    refreshButton.click();

    expect(authService.renovarSessao).toHaveBeenCalled();
    expect(toastr.success).toHaveBeenCalledWith('Sua sessão foi atualizada.', 'Sessão ativa');
  });
});
