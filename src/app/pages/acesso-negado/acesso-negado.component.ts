import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-acesso-negado',
  standalone: true,
  imports: [],
  templateUrl: './acesso-negado.component.html',
  styleUrl: './acesso-negado.component.scss'
})
export class AcessoNegadoComponent implements OnInit, OnDestroy {
  segundosRestantes = 10;
  private intervalo?: ReturnType<typeof setInterval>;

  private router = inject(Router);

  ngOnInit(): void {
    this.intervalo = setInterval(() => {
      this.segundosRestantes--;
      if (this.segundosRestantes <= 0) {
        this.IrParaHome();
      }
    }, 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalo);
  }

  IrParaHome(): void {
    clearInterval(this.intervalo);
    this.router.navigate(['/home']);
  }
}
