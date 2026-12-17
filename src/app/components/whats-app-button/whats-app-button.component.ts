import { Component } from '@angular/core';
import { WHATSAPP_HREF } from './WhatsAppLink';

@Component({
  selector: 'app-whats-app-button',
  standalone: true,
  imports: [],
  templateUrl: './whats-app-button.component.html',
  styleUrl: './whats-app-button.component.scss'
})
export class WhatsAppButtonComponent {
  readonly whatsappLink = WHATSAPP_HREF;
}
