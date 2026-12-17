import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomeComponent } from './home.component';
import { WHATSAPP_HREF } from '../../components/whats-app-button/WhatsAppLink';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])]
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
});
