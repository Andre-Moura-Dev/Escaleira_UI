import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EbooksComponent } from './ebooks.component';

describe('EbooksComponent', () => {
  let component: EbooksComponent;
  let fixture: ComponentFixture<EbooksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EbooksComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EbooksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('E-books');
    expect(fixture.nativeElement.querySelectorAll('app-card').length).toBe(3);
  });
});
