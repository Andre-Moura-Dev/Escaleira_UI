import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [RouterLink, SharedModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() titulo = '';
  @Input() descricao = '';
  @Input() icone = '';
  @Input() rota = '/home';
}
