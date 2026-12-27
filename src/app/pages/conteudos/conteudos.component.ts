import { Component } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { SessionControlsComponent } from '../../components/session-controls/session-controls.component';

@Component({
  selector: 'app-conteudos',
  standalone: true,
  imports: [CardComponent, SessionControlsComponent],
  templateUrl: './conteudos.component.html',
  styleUrl: './conteudos.component.scss'
})
export class ConteudosComponent {
  cards = [
    {
      titulo: 'Alimentação e nutrição',
      descricao: 'Ideias para construir hábitos alimentares mais equilibrados no dia a dia.',
      icone: 'pi pi-heart',
      rota: '/nutricao'
    },
    {
      titulo: 'Movimento e treino',
      descricao: 'Orientações para manter a consistência e evoluir na sua rotina de exercícios.',
      icone: 'pi pi-bolt',
      rota: '/personal'
    },
    {
      titulo: 'Materiais e guias',
      descricao: 'Acesse conteúdos práticos para consultar e aprender no seu ritmo.',
      icone: 'pi pi-book',
      rota: '/ebooks'
    }
  ];
}
