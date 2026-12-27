import { Component } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { SessionControlsComponent } from '../../components/session-controls/session-controls.component';

@Component({
  selector: 'app-nutricao',
  standalone: true,
  imports: [CardComponent, SessionControlsComponent],
  templateUrl: './nutricao.component.html',
  styleUrl: './nutricao.component.scss'
})
export class NutricaoComponent {
  cards = [
    {
      titulo: 'Plano alimentar personalizado',
      descricao: 'Estratégias alimentares pensadas para sua rotina, suas preferências e seus objetivos.',
      icone: 'pi pi-heart',
      rota: '/nutricao'
    },
    {
      titulo: 'Avaliação e objetivos',
      descricao: 'Conheça seus indicadores e use essas informações para orientar seus próximos passos.',
      icone: 'pi pi-chart-line',
      rota: '/avaliacao-fisica'
    },
    {
      titulo: 'Treino complementar',
      descricao: 'Combine alimentação e movimento com uma rotina de exercícios adequada a você.',
      icone: 'pi pi-bolt',
      rota: '/treino'
    }
  ];
}
