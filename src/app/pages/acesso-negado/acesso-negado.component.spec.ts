import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { AcessoNegadoComponent } from './acesso-negado.component';
import { routes } from '../../app.routes';

describe('AcessoNegadoComponent', () => {
  let component: AcessoNegadoComponent;
  let fixture: ComponentFixture<AcessoNegadoComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcessoNegadoComponent],
      providers: [provideRouter(routes)]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AcessoNegadoComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate back to the home route', () => {
    const navigate = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    const button = fixture.nativeElement.querySelector('.btn-inicio') as HTMLButtonElement;

    button.click();

    expect(navigate).toHaveBeenCalledOnceWith(['/home']);
  });

  it('should be configured without the sidebar', () => {
    const route = routes.find(item => item.path === 'acesso-negado');

    expect(route?.data?.['semSidebar']).toBeTrue();
  });
});
