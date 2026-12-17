import { Component } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';

@Component({
  selector: 'app-personal',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './personal.component.html',
  styleUrl: './personal.component.scss'
})
export class PersonalComponent {
  cards = [
    {
      titulo: 'Treino personalizado',
      descricao: 'Exercícios planejados de acordo com sua experiência, rotina e objetivos.',
      icone: 'pi pi-bolt',
      rota: '/personal'
    },
    {
      titulo: 'Prescrição de treino',
      descricao: 'Tenha uma planilha organizada para orientar seus treinos no dia a dia.',
      icone: 'pi pi-list',
      rota: '/treino'
    },
    {
      titulo: 'Acompanhamento da evolução',
      descricao: 'Ajuste o planejamento conforme sua adaptação e acompanhe seus resultados.',
      icone: 'pi pi-chart-line',
      rota: '/avaliacao-fisica'
    }
  ];
}
