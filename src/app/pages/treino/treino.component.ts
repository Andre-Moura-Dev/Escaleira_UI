import { Component } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { SessionControlsComponent } from '../../components/session-controls/session-controls.component';

@Component({
  selector: 'app-treino',
  standalone: true,
  imports: [CardComponent, SessionControlsComponent],
  templateUrl: './treino.component.html',
  styleUrl: './treino.component.scss'
})
export class TreinoComponent {
  cards = [
    {
      titulo: 'Planilha personalizada',
      descricao: 'Uma estrutura de treino ajustada ao seu nível, objetivo e disponibilidade.',
      icone: 'pi pi-list',
      rota: '/treino'
    },
    {
      titulo: 'Acompanhamento profissional',
      descricao: 'Conte com orientação para executar os exercícios e evoluir com segurança.',
      icone: 'pi pi-bolt',
      rota: '/personal'
    },
    {
      titulo: 'Avaliação física',
      descricao: 'Use seus indicadores como referência para acompanhar sua jornada de treino.',
      icone: 'pi pi-chart-line',
      rota: '/avaliacao-fisica'
    }
  ];
}
