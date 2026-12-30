import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DadosService } from '../services/dados';
import { Projeto, Tarefa } from '../models/models';

@Component({
  selector: 'app-projeto-detalhe',
  templateUrl: './projeto-detalhe.page.html',
  styleUrls: ['./projeto-detalhe.page.scss'],
  standalone: false,
})
export class ProjetoDetalhePage {
  projetoId = 0;
  projeto?: Projeto;
  tarefas: Tarefa[] = [];
  projetos: Projeto[] = [];

  // modal criar/editar
  modalAberto = false;
  aEditar: Tarefa | null = null;
  form = { titulo: '', descricao: '', dataLimite: '' };

  // folha "mover tarefa"
  moverAberto = false;
  aMover: Tarefa | null = null;
  destinoId = 0;

  constructor(
    private route: ActivatedRoute,
    private dados: DadosService,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    // fica "à escuta" do :id da rota
    this.route.paramMap.subscribe(params => {
      this.projetoId = Number(params.get('id'));
      console.log('ID do projeto:', this.projetoId);
      this.atualizar();
    });
  }

  ionViewWillEnter() {
    this.atualizar();
  }

  atualizar() {
    this.projeto = this.dados.getProjeto(this.projetoId);
    this.tarefas = this.dados.getTarefasDoProjeto(this.projetoId);
    this.projetos = this.dados.getProjetos();
  }

  emAtraso(t: Tarefa): boolean {
    const hoje = new Date().toISOString().slice(0, 10);
    return !t.concluida && !!t.dataLimite && t.dataLimite < hoje;
  }

  // ---------- Criar / editar ----------
  abrirCriar() {
    this.aEditar = null;
    this.form = { titulo: '', descricao: '', dataLimite: '' };
    this.modalAberto = true;
  }

  abrirEditar(t: Tarefa) {
    this.aEditar = t;
    this.form = { titulo: t.titulo, descricao: t.descricao, dataLimite: t.dataLimite };
    this.modalAberto = true;
  }

  fecharModal() {
    this.modalAberto = false;
  }

  guardar() {
    if (!this.form.titulo.trim() || !this.projeto) return;

    if (this.aEditar) {
      this.dados.editarTarefa(this.aEditar.id, this.form);
    } else {
      this.dados.criarTarefa({ projetoId: this.projeto.id, ...this.form });
    }
    this.fecharModal();
    this.atualizar();
  }

  // ---------- Eliminar ----------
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

  eliminarAtual() {
    if (!this.aEditar) return;
    const tarefa = this.aEditar;
    this.fecharModal();
    this.eliminar(tarefa);
  }

  abrirMover(t: Tarefa) {
    this.aMover = t;
    this.destinoId = t.projetoId;
    this.moverAberto = true;
  }

  fecharMover() {
    this.moverAberto = false;
  }

  mover() {
    if (this.aMover) {
      this.dados.editarTarefa(this.aMover.id, { projetoId: this.destinoId });
    }
    this.fecharMover();
    this.atualizar();
  }
}