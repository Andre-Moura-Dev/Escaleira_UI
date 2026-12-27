import { Component } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { SessionControlsComponent } from '../../components/session-controls/session-controls.component';

@Component({
  selector: 'app-ebooks',
  standalone: true,
  imports: [CardComponent, SessionControlsComponent],
  templateUrl: './ebooks.component.html',
  styleUrl: './ebooks.component.scss'
})
export class EbooksComponent {
  cards = [
    {
      titulo: 'Guias de nutrição',
      descricao: 'Materiais práticos para apoiar escolhas alimentares mais conscientes.',
      icone: 'pi pi-heart',
      rota: '/nutricao'
    },
    {
      titulo: 'Materiais de treino',
      descricao: 'Conteúdos para ajudar você a entender e organizar sua rotina de exercícios.',
      icone: 'pi pi-bolt',
      rota: '/treino'
    },
    {
      titulo: 'Conteúdos para consultar',
      descricao: 'Informações organizadas para acompanhar seus hábitos e objetivos.',
      icone: 'pi pi-comments',
      rota: '/conteudos'
    }
  ];
}
