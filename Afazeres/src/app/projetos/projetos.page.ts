import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DadosService } from '../services/dados';
import { Projeto } from '../models/models';

@Component({
  selector: 'app-projetos',
  templateUrl: './projetos.page.html',
  styleUrls: ['./projetos.page.scss'],
  standalone: false,
})
export class ProjetosPage {
  projetos: Projeto[] = [];
  categorias: string[] = [];
  filtro = 'Todas';
  emAtraso = 0;

  modalAberto = false;
  aEditar: Projeto | null = null;
  form = { nome: '', categoria: 'Escola' };

  constructor(
    private dados: DadosService,
    private alertCtrl: AlertController,
    private router: Router
  ) {
    this.categorias = this.dados.categorias;
  }

  // corre sempre que entras nesta página
  ionViewWillEnter() {
    this.atualizar();
  }

  atualizar() {
    this.projetos = this.dados.getProjetos();
    this.emAtraso = this.dados.getTarefasEmAtraso().length;
  }

  get projetosFiltrados(): Projeto[] {
    if (this.filtro === 'Todas') return this.projetos;
    return this.projetos.filter(p => p.categoria === this.filtro);
  }

  contarTarefas(projetoId: number): number {
    return this.dados.getTarefasDoProjeto(projetoId).length;
  }

  contarAtraso(projetoId: number): number {
    return this.dados.getTarefasEmAtraso().filter(t => t.projetoId === projetoId).length;
  }

  corCategoria(categoria: string): string {
    const cores: Record<string, string> = {
      Escola: 'var(--ion-color-primary)',
      Trabalho: 'var(--ion-color-tertiary)',
      Pessoal: '#8bbfb3',
      Outro: 'var(--ion-color-secondary)',
    };
    return cores[categoria] || 'var(--ion-color-medium)';
  }

  // ---------- Navegação ----------
  abrirProjeto(p: Projeto) {
    this.router.navigate(['/tabs/projetos', p.id]);
  }

  // ---------- Modal ----------
  abrirCriar() {
    this.aEditar = null;
    this.form = { nome: '', categoria: 'Escola' };
    this.modalAberto = true;
  }

  abrirEditar(p: Projeto) {
    this.aEditar = p;
    this.form = { nome: p.nome, categoria: p.categoria };
    this.modalAberto = true;
  }

  fecharModal() {
    this.modalAberto = false;
  }

  guardar() {
    if (!this.form.nome.trim()) return;

    if (this.aEditar) {
      this.dados.editarProjeto(this.aEditar.id, this.form);
    } else {
      this.dados.criarProjeto(this.form);
    }
    this.fecharModal();
    this.atualizar();
  }

  async eliminar(p: Projeto) {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar projeto',
      message: `Eliminar "${p.nome}"? As tarefas deste projeto também serão apagadas.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.dados.eliminarProjeto(p.id);
            this.atualizar();
          },
        },
      ],
    });
    await alert.present();
  }
}
