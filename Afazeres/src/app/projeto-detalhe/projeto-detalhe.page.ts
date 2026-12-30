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
  form = { titulo: '', descricao: '', dataLimite: '', imagem: '' };

  // folha "mover tarefa"
  moverAberto = false;
  aMover: Tarefa | null = null;
  destinoId = 0;

  constructor(
    private route: ActivatedRoute,
    private dados: DadosService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    // fica "à escuta" do :id da rota
    this.route.paramMap.subscribe(params => {
      this.projetoId = Number(params.get('id'));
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
    this.form = { titulo: '', descricao: '', dataLimite: '', imagem: '' };
    this.modalAberto = true;
  }

  abrirEditar(t: Tarefa) {
    this.aEditar = t;
    this.form = {
      titulo: t.titulo,
      descricao: t.descricao,
      dataLimite: t.dataLimite,
      imagem: t.imagem || '',
    };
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

  // ---------- Imagem ----------
  async escolherImagem(event: Event) {
    const input = event.target as HTMLInputElement;
    const ficheiro = input.files?.[0];
    if (!ficheiro) return;

    this.form.imagem = await this.reduzirImagem(ficheiro);
    input.value = ''; // permite escolher a mesma imagem outra vez
  }

  removerImagem() {
    this.form.imagem = '';
  }

  // reduz a imagem para no máximo 800px e converte para JPEG (texto base64)
  private reduzirImagem(ficheiro: File, tamanhoMax = 800): Promise<string> {
    return new Promise((resolve, reject) => {
      const leitor = new FileReader();

      leitor.onload = () => {
        const img = new Image();

        img.onload = () => {
          const escala = Math.min(1, tamanhoMax / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * escala);
          canvas.height = Math.round(img.height * escala);
          canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.7));
        };

        img.onerror = reject;
        img.src = leitor.result as string;
      };

      leitor.onerror = reject;
      leitor.readAsDataURL(ficheiro);
    });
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

  // ---------- Mover ----------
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