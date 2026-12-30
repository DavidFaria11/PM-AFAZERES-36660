import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DadosService } from '../services/dados';
import { Tarefa } from '../models/models';

@Component({
  selector: 'app-tarefas',
  templateUrl: './tarefas.page.html',
  styleUrls: ['./tarefas.page.scss'],
  standalone: false,
})
export class TarefasPage {
  tarefas: Tarefa[] = [];
  filtro = 'porFazer'; // 'porFazer' | 'atraso' | 'concluidas'

  constructor(
    private dados: DadosService,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.atualizar();
  }

  atualizar() {
    // ordena por data limite (as sem data ficam no fim)
    this.tarefas = this.dados
      .getTarefas()
      .sort((a, b) => (a.dataLimite || '9999').localeCompare(b.dataLimite || '9999'));
  }

  get tarefasFiltradas(): Tarefa[] {
    if (this.filtro === 'atraso') return this.tarefas.filter(t => this.emAtraso(t));
    if (this.filtro === 'concluidas') return this.tarefas.filter(t => t.concluida);
    return this.tarefas.filter(t => !t.concluida);
  }

  get numAtraso(): number {
    return this.tarefas.filter(t => this.emAtraso(t)).length;
  }

  emAtraso(t: Tarefa): boolean {
    const hoje = new Date().toISOString().slice(0, 10);
    return !t.concluida && !!t.dataLimite && t.dataLimite < hoje;
  }

  nomeProjeto(projetoId: number): string {
    return this.dados.getProjeto(projetoId)?.nome || 'Sem projeto';
  }

  alternarConcluida(t: Tarefa) {
    this.dados.editarTarefa(t.id, { concluida: !t.concluida });
    this.atualizar();
  }

  abrirProjeto(t: Tarefa) {
    this.router.navigate(['/tabs/projetos', t.projetoId]);
  }

  async eliminar(t: Tarefa) {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar tarefa',
      message: `Tens a certeza que queres eliminar "${t.titulo}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.dados.eliminarTarefa(t.id);
            this.atualizar();
          },
        },
      ],
    });
    await alert.present();
  }
}