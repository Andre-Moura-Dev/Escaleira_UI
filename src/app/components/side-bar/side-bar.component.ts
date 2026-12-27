import { Component, EventEmitter, Output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { AuthServiceService } from '../../services/auth/auth-service.service';

interface ItemMenu {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, SharedModule],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.scss'
})
export class SideBarComponent {
  aberta = signal(false);
  recolhida = signal(false);

  constructor(private authService: AuthServiceService) {}

  @Output() sidebarVisibilityChange = new EventEmitter<boolean>();

  menu: ItemMenu[] = [
    { label: 'Início', icon: 'pi pi-home', route: '/home' },
    { label: 'Nutrição', icon: 'pi pi-heart', route: '/nutricao' },
    { label: 'Avaliação física', icon: 'pi pi-chart-line', route: '/avaliacao-fisica' },
    { label: 'Personal trainer', icon: 'pi pi-bolt', route: '/personal' },
    { label: 'Prescrição de treino', icon: 'pi pi-list', route: '/treino' },
    { label: 'E-books', icon: 'pi pi-book', route: '/ebooks' },
    { label: 'Conteúdos', icon: 'pi pi-comments', route: '/conteudos' },
  ]

  abrir(): void {
    this.aberta.set(true);
    this.recolhida.set(false);
    this.sidebarVisibilityChange.emit(true);
  }

  fechar(): void {
    this.aberta.set(false);
    this.recolhida.set(true);
    this.sidebarVisibilityChange.emit(false);
  }

  deslogar(): void {
    this.authService.logout();
  }
}
