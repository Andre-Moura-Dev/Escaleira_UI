import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { SideBarComponent } from './components/side-bar/side-bar.component';
import { LoadingService } from './services/loading/loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SideBarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Escaleira - Performance e Nutrição';

  private router = inject(Router);
  showSidebar = signal(false);
  sidebarVisible = signal(true);
  readonly loadingSpinner = inject(LoadingService).loading;

  constructor () {
    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => {
        let rota = this.router.routerState.snapshot.root;
        while (rota.firstChild) rota = rota.firstChild;
        this.showSidebar.set(!rota.data['semSidebar']);
      });
  }
}
