import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { ProjetoDetalhePageRoutingModule } from './projeto-detalhe-routing.module';

import { ProjetoDetalhePage } from './projeto-detalhe.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProjetoDetalhePageRoutingModule
  ],
  declarations: [ProjetoDetalhePage]
})
export class ProjetoDetalhePageModule {}
