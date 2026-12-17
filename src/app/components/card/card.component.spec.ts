import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CardComponent } from './card.component';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the service content and its destination', () => {
    component.titulo = 'Nutrição';
    component.descricao = 'Plano alimentar personalizado.';
    component.icone = 'pi pi-heart';
    component.rota = '/nutricao';
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('h3').textContent).toContain('Nutrição');
    expect(fixture.nativeElement.querySelector('p').textContent).toContain('Plano alimentar personalizado.');
    expect(fixture.nativeElement.querySelector('a').getAttribute('href')).toBe('/nutricao');
  });
});
