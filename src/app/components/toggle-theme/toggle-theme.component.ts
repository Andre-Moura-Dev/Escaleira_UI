import { Component, OnInit, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';

type Tema = 'light' | 'dark';

@Component({
  selector: 'app-toggle-theme',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './toggle-theme.component.html',
  styleUrl: './toggle-theme.component.scss'
})
export class ToggleThemeComponent implements OnInit {
  private document = inject(DOCUMENT);
  tema = signal<Tema>('light');

  ngOnInit(): void {
    const atual = this.document.documentElement.getAttribute('data-bs-theme');
    this.tema.set(atual === 'dark' ? 'dark' : 'light');
  }

  alternarTema() {
    const novo: Tema = this.tema() === 'light' ? 'dark' : 'light';
    this.tema.set(novo);

    this.document.documentElement.setAttribute('data-bs-theme', novo);
    const link = this.document.getElementById('app-theme') as HTMLLinkElement | null;
    if (link) link.href = `lara-${novo}-teal.css`;
    
    localStorage.setItem('theme', novo);
  }
}
