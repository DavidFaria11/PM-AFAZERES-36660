import { Injectable } from '@angular/core';
import { Projeto, Tarefa } from '../models/models';

@Injectable({
  providedIn: 'root',
})
export class DadosService {
  categorias = ['Escola', 'Trabalho', 'Pessoal', 'Outro'];

  private projetos: Projeto[] = [];
  private tarefas: Tarefa[] = [];

  constructor() {
    this.carregar();
  }

  // ---------- Armazenamento ----------
  private carregar() {
    this.projetos = JSON.parse(localStorage.getItem('projetos') || '[]');
    this.tarefas = JSON.parse(localStorage.getItem('tarefas') || '[]');
  }

  private guardar() {
    localStorage.setItem('projetos', JSON.stringify(this.projetos));
    localStorage.setItem('tarefas', JSON.stringify(this.tarefas));
  }

  // ---------- Projetos ----------
  getProjetos(): Projeto[] {
    return [...this.projetos];
  }

  getProjeto(id: number): Projeto | undefined {
    return this.projetos.find(p => p.id === id);
  }

  criarProjeto(dados: Omit<Projeto, 'id'>) {
    this.projetos.push({ id: Date.now(), ...dados });
    this.guardar();
  }

  editarProjeto(id: number, dados: Partial<Projeto>) {
    const projeto = this.getProjeto(id);
    if (projeto) {
      Object.assign(projeto, dados);
      this.guardar();
    }
  }

  eliminarProjeto(id: number) {
    this.projetos = this.projetos.filter(p => p.id !== id);
    this.tarefas = this.tarefas.filter(t => t.projetoId !== id);
    this.guardar();
  }

  // ---------- Tarefas ----------
  getTarefas(): Tarefa[] {
    return [...this.tarefas];
  }

  getTarefasDoProjeto(projetoId: number): Tarefa[] {
    return this.tarefas.filter(t => t.projetoId === projetoId);
  }

  criarTarefa(dados: Omit<Tarefa, 'id' | 'concluida'>) {
    this.tarefas.push({ id: Date.now(), concluida: false, ...dados });
    this.guardar();
  }

  editarTarefa(id: number, dados: Partial<Tarefa>) {
    const tarefa = this.tarefas.find(t => t.id === id);
    if (tarefa) {
      Object.assign(tarefa, dados);
      this.guardar();
    }
  }

  eliminarTarefa(id: number) {
    this.tarefas = this.tarefas.filter(t => t.id !== id);
    this.guardar();
  }

  getTarefasEmAtraso(): Tarefa[] {
    const hoje = new Date().toISOString().slice(0, 10);
    return this.tarefas.filter(t => !t.concluida && t.dataLimite && t.dataLimite < hoje);
  }
}