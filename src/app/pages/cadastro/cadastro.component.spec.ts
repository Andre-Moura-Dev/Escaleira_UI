import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { of } from 'rxjs';
import { UsuarioService } from '../../services/usuario.service';
import { CadastroComponent } from './cadastro.component';

describe('CadastroComponent', () => {
  let fixture: ComponentFixture<CadastroComponent>;
  let component: CadastroComponent;
  let usuarioService: jasmine.SpyObj<UsuarioService>;

  beforeEach(async () => {
    usuarioService = jasmine.createSpyObj<UsuarioService>('UsuarioService', ['postUsuarios']);
    usuarioService.postUsuarios.and.returnValue(of({}));

    await TestBed.configureTestingModule({
      imports: [CadastroComponent],
      providers: [
        { provide: UsuarioService, useValue: usuarioService },
        provideRouter([]),
        { provide: ToastrService, useValue: { success: jasmine.createSpy('success'), error: jasmine.createSpy('error') } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CadastroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
  });

  it('rejects mismatched passwords without sending the registration', () => {
    component.formCadastro.setValue({
      nome: 'Ana Silva',
      email: 'ana@example.com',
      senha: 'senha-segura',
      confirmarSenha: 'outra-senha'
    });

    component.criarConta();

    expect(component.formCadastro.hasError('senhasDiferentes')).toBeTrue();
    expect(usuarioService.postUsuarios).not.toHaveBeenCalled();
  });

  it('registers new accounts as visitors', () => {
    component.formCadastro.setValue({
      nome: 'Ana Silva',
      email: 'ana@example.com',
      senha: 'senha-segura',
      confirmarSenha: 'senha-segura'
    });

    component.criarConta();

    expect(usuarioService.postUsuarios).toHaveBeenCalledOnceWith({
      nome: 'Ana Silva',
      email: 'ana@example.com',
      senha: 'senha-segura',
      tipoUsuario: 'VISITANTE'
    });
  });
});
