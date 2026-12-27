import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { of, throwError } from 'rxjs';
import { AuthServiceService } from '../../services/auth-service.service';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authService: jasmine.SpyObj<AuthServiceService>;
  let toastr: jasmine.SpyObj<ToastrService>;

  beforeEach(async () => {
    localStorage.removeItem('escaleira_usuario_lembrado');
    authService = jasmine.createSpyObj<AuthServiceService>('AuthServiceService', ['login']);
    toastr = jasmine.createSpyObj<ToastrService>('ToastrService', ['success', 'error']);

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: AuthServiceService, useValue: authService },
        provideRouter([]),
        { provide: ToastrService, useValue: toastr }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    spyOn(TestBed.inject(Router), 'navigateByUrl').and.resolveTo(true);
  });

  afterEach(() => localStorage.removeItem('escaleira_usuario_lembrado'));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('marks empty fields as touched and does not submit', () => {
    component.fazerLogin();

    expect(component.formLogin.controls.email.touched).toBeTrue();
    expect(component.formLogin.controls.senha.touched).toBeTrue();
    expect(authService.login).not.toHaveBeenCalled();
    expect(toastr.error).toHaveBeenCalledOnceWith(
      'Informe seu e-mail e sua senha.',
      'Verifique seus dados'
    );
  });

  it('rejects an invalid email before submitting', () => {
    component.formLogin.controls.email.setValue('email-invalido');
    component.formLogin.controls.senha.setValue('senha');

    component.fazerLogin();

    expect(component.formLogin.controls.email.hasError('email')).toBeTrue();
    expect(authService.login).not.toHaveBeenCalled();
    expect(toastr.error).toHaveBeenCalledOnceWith(
      'Digite um e-mail válido.',
      'Verifique seus dados'
    );
  });

  it('shows a toast when the server rejects the credentials', () => {
    authService.login.and.returnValue(throwError(() => ({ status: 401 })));
    component.formLogin.controls.email.setValue('ana@example.com');
    component.formLogin.controls.senha.setValue('senha-incorreta');

    component.fazerLogin();

    expect(toastr.error).toHaveBeenCalledOnceWith('E-mail ou senha incorretos!');
  });

  it('remembers only the email after a successful login when selected', () => {
    authService.login.and.returnValue(of({
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
      idUsuario: 1,
      tipoUsuario: 'VISITANTE'
    }));
    component.formLogin.controls.email.setValue('ana@example.com');
    component.formLogin.controls.senha.setValue('senha');
    component.lembrarUsuario.setValue(true);

    component.fazerLogin();

    expect(localStorage.getItem('escaleira_usuario_lembrado')).toBe('ana@example.com');
  });

  it('keeps Google login disabled until an OAuth URL is configured', () => {
    const googleButton = fixture.nativeElement.querySelector('.google-button') as HTMLButtonElement;

    expect(googleButton.disabled).toBeTrue();
    expect(googleButton.title).toBe('Login com Google não configurado');
  });
});
