import { Component } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { SessionControlsComponent } from '../../components/session-controls/session-controls.component';

@Component({
  selector: 'app-avaliacao-fisica',
  standalone: true,
  imports: [CardComponent, SessionControlsComponent],
  templateUrl: './avaliacao-fisica.component.html',
  styleUrl: './avaliacao-fisica.component.scss'
})
export class AvaliacaoFisicaComponent {
  cards = [
    {
      titulo: 'Avaliação inicial',
      descricao: 'Um ponto de partida para conhecer seus indicadores e definir objetivos realistas.',
      icone: 'pi pi-chart-line',
      rota: '/avaliacao-fisica'
    },
    {
      titulo: 'Nutrição e hábitos',
      descricao: 'Entenda como suas escolhas diárias podem fazer parte do seu plano de evolução.',
      icone: 'pi pi-heart',
      rota: '/nutricao'
    },
    {
      titulo: 'Treino acompanhado',
      descricao: 'Conheça opções de acompanhamento para manter seus treinos alinhados aos seus objetivos.',
      icone: 'pi pi-bolt',
      rota: '/personal'
    }
  ];
}
