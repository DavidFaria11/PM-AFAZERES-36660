import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DadosService } from '../services/dados';
import { Tarefa } from '../models/models';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage {
  tarefas: Tarefa[] = [];
  diaSelecionado = this.hoje();
  diasMarcados: { date: string; textColor: string; backgroundColor: string }[] = [];

  constructor(private dados: DadosService, private router: Router) {}

  ionViewWillEnter() {
    this.atualizar();
  }

  hoje(): string {
    return new Date().toISOString().slice(0, 10); // 'AAAA-MM-DD'
  }

  atualizar() {
    this.tarefas = this.dados.getTarefas();
    this.marcarDias();
  }

  // pinta no calendário os dias com tarefas por fazer
  marcarDias() {
    const datas = new Set(
      this.tarefas.filter(t => t.dataLimite && !t.concluida).map(t => t.dataLimite)
    );

    this.diasMarcados = [...datas].map(data => {
      const atraso = data < this.hoje();
      return {
        date: data,
        textColor: atraso ? '#b5472b' : '#0f5f5a',
        backgroundColor: atraso ? '#f6e0d8' : '#d7ebe6',
      };
    });
  }

  mudarDia(ev: any) {
    const valor = ev.detail.value as string;
    if (valor) {
      this.diaSelecionado = valor.slice(0, 10);
    }
  }

  get tarefasDoDia(): Tarefa[] {
    return this.tarefas.filter(t => t.dataLimite === this.diaSelecionado);
  }

  get numHoje(): number {
    return this.tarefas.filter(t => !t.concluida && t.dataLimite === this.hoje()).length;
  }

  get numAtraso(): number {
    return this.dados.getTarefasEmAtraso().length;
  }

  emAtraso(t: Tarefa): boolean {
    return !t.concluida && !!t.dataLimite && t.dataLimite < this.hoje();
  }

  nomeProjeto(projetoId: number): string {
    return this.dados.getProjeto(projetoId)?.nome || 'Sem projeto';
  }

  abrirProjeto(t: Tarefa) {
    this.router.navigate(['/tabs/projetos', t.projetoId]);
  }
}