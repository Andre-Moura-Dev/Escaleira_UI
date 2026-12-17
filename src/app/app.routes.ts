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

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'nutricao',
        component: NutricaoComponent
    },
    {
        path: 'avaliacao-fisica',
        component: AvaliacaoFisicaComponent
    },
    {
        path: 'personal',
        component: PersonalComponent
    },
    {
        path: 'treino',
        component: TreinoComponent
    },
    {
        path: 'ebooks',
        component: EbooksComponent
    },
    {
        path: 'conteudos',
        component: ConteudosComponent
    },
    {
        path: 'login',
        component: LoginComponent,
        data: { semSidebar: true }
    },
    {
        path: 'acesso-negado',
        component: AcessoNegadoComponent,
        data: { semSidebar: true }
    },
    {
        path: '**',
        redirectTo: 'home'
    }
];