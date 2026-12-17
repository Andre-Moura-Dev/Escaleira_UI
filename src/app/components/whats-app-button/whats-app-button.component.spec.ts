import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatsAppButtonComponent } from './whats-app-button.component';
import { WHATSAPP_HREF } from './WhatsAppLink';

describe('WhatsAppButtonComponent', () => {
  let component: WhatsAppButtonComponent;
  let fixture: ComponentFixture<WhatsAppButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatsAppButtonComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WhatsAppButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link to the configured WhatsApp chat', () => {
    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;

    expect(link.href).toBe(WHATSAPP_HREF);
    expect(link.target).toBe('_blank');
    expect(link.rel).toContain('noopener');
    expect(link.getAttribute('aria-label')).toBe('Fale conosco pelo WhatsApp');
    expect(link.querySelector('span')).toBeNull();
  });
});
