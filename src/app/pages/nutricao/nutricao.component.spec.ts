import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NutricaoComponent } from './nutricao.component';

describe('NutricaoComponent', () => {
  let component: NutricaoComponent;
  let fixture: ComponentFixture<NutricaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NutricaoComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NutricaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Nutrição');
    expect(fixture.nativeElement.querySelectorAll('app-card').length).toBe(3);
  });
});
