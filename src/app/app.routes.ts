import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { NutricaoComponent } from './pages/nutricao/nutricao.component';
import { AvaliacaoFisicaComponent } from './pages/avaliacao-fisica/avaliacao-fisica.component';
import { PersonalComponent } from './pages/personal/personal.component';
import { TreinoComponent } from './pages/treino/treino.component';
import { EbooksComponent } from './pages/ebooks/ebooks.component';
import { ConteudosComponent } from './pages/conteudos/conteudos.component';
import { AcessoNegadoComponent } from './pages/acesso-negado/acesso-negado.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'home',
        canActivate: [authGuard],
        component: HomeComponent
    },
    {
        path: 'nutricao',
        canActivate: [
            authGuard,
            roleGuard
        ],
        component: NutricaoComponent,
        data: {
            roles: ['ADMINISTRADOR', 'VISITANTE']
        }
    },
    {
        path: 'avaliacao-fisica',
        canActivate: [
            authGuard,
            roleGuard
        ],
        component: AvaliacaoFisicaComponent,
        data: {
            roles: ['ADMINISTRADOR', 'VISITANTE']
        }
    },
    {
        path: 'personal',
        canActivate: [
            authGuard,
            roleGuard
        ],
        component: PersonalComponent,
        data: {
            roles: ['ADMINISTRADOR', 'VISITANTE']
        }
    },
    {
        path: 'treino',
        canActivate: [
            authGuard,
            roleGuard
        ],
        component: TreinoComponent,
        data: {
            roles: ['ADMINISTRADOR', 'VISITANTE']
        }
    },
    {
        path: 'ebooks',
        canActivate: [
            authGuard,
            roleGuard
        ],
        component: EbooksComponent,
        data: {
            roles: ['ADMINISTRADOR', 'VISITANTE']
        }
    },
    {
        path: 'conteudos',
        canActivate: [
            authGuard,
            roleGuard
        ],
        component: ConteudosComponent,
        data: {
            roles: ['ADMINISTRADOR', 'VISITANTE']
        }
    },
    {
        path: 'login',
        component: LoginComponent,
        data: { semSidebar: true }
    },
    {
        path: 'cadastro',
        component: CadastroComponent,
    },
    {
        path: 'acesso-negado',
        canActivate: [authGuard],
        component: AcessoNegadoComponent,
    },
    {
        path: '**',
        redirectTo: 'login'
    }
];