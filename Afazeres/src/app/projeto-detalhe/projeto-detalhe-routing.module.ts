import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProjetoDetalhePage } from './projeto-detalhe.page';

const routes: Routes = [
  {
    path: '',
    component: ProjetoDetalhePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjetoDetalhePageRoutingModule {}
