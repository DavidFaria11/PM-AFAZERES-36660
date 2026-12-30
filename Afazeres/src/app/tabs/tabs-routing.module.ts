import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'projetos',
        children: [
          {
            path: '',
            loadChildren: () => import('../projetos/projetos.module').then(m => m.ProjetosPageModule),
          },
          {
            path: ':id',
            loadChildren: () => import('../projeto-detalhe/projeto-detalhe.module').then(m => m.ProjetoDetalhePageModule),
          },
        ],
      },
      {
        path: 'tarefas',
        loadChildren: () => import('../tarefas/tarefas.module').then(m => m.TarefasPageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/projetos',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/projetos',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule { }
