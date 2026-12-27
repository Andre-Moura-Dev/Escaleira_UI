import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { WHATSAPP_HREF } from '../../components/whats-app-button/WhatsAppLink';
import { WhatsAppButtonComponent } from '../../components/whats-app-button/whats-app-button.component';
import { SessionControlsComponent } from '../../components/session-controls/session-controls.component';
import { CardComponent } from '../../components/card/card.component';

interface Servico {
  titulo: string;
  descricao: string;
  icone: string;
  rota: string;
}

interface Diferencial {
  titulo: string;
  descricao: string;
  icone: string;
}

interface Passo {
  titulo: string;
  descricao: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SharedModule, WhatsAppButtonComponent, SessionControlsComponent, CardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  
  whatsappLink = WHATSAPP_HREF; // Link do WhatsApp

  servicos: Servico[] = [
    {
      titulo: 'Nutrição',
      descricao: 'Plano alimentar individual, pensado para a sua rotina e seus objetivos.',
      icone: 'pi pi-heart',
      rota: '/nutricao',
    },
    {
      titulo: 'Avaliação física',
      descricao: 'Medidas e indicadores para acompanhar a sua evolução de perto.',
      icone: 'pi pi-chart-line',
      rota: '/avaliacao-fisica',
    },
    {
      titulo: 'Personal trainer',
      descricao: 'Treinos acompanhados, com orientação em cada exercício.',
      icone: 'pi pi-bolt',
      rota: '/personal',
    },
    {
      titulo: 'Prescrição de treino',
      descricao: 'Planilha de treino sob medida para treinar com segurança onde quiser.',
      icone: 'pi pi-list',
      rota: '/treino',
    },
    {
      titulo: 'E-books',
      descricao: 'Materiais práticos de alimentação e treino para consultar a qualquer hora.',
      icone: 'pi pi-book',
      rota: '/ebooks',
    },
    {
      titulo: 'Conteúdos',
      descricao: 'Dicas e orientações para manter bons hábitos no dia a dia.',
      icone: 'pi pi-comments',
      rota: '/conteudos',
    },
  ];

  diferenciais: Diferencial[] = [
    {
      titulo: 'Atendimento individual',
      descricao: 'Nada de plano genérico: tudo é montado para você.',
      icone: 'pi pi-user'
    },
    {
      titulo: 'Online e presencial',
      descricao: 'Escolha o formato que cabe na sua rotina.',
      icone: 'pi pi-globe'
    },
    {
      titulo: 'Acompanhamento contínuo',
      descricao: 'Ajustes constantes conforme o seu resultado.',
      icone: 'pi pi-sync',
    },
  ];

  passos: Passo[] = [
    { titulo: 'Agende', descricao: 'Fale pelo WhatsApp e escolha o melhor horário.' },
    { titulo: 'Avaliação', descricao: 'Entendemos o seu momento, rotina e objetivos.' },
    { titulo: 'Acompanhamento', descricao: 'Você recebe o plano e é acompanhado de perto.' },
  ];
}
