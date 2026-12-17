import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AvaliacaoFisicaComponent } from './avaliacao-fisica.component';

describe('AvaliacaoFisicaComponent', () => {
  let component: AvaliacaoFisicaComponent;
  let fixture: ComponentFixture<AvaliacaoFisicaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvaliacaoFisicaComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AvaliacaoFisicaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Avaliação física');
    expect(fixture.nativeElement.querySelectorAll('app-card').length).toBe(3);
  });
});
