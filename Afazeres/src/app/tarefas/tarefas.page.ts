import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  dataLimite: string;
}

@Component({
  selector: 'app-tarefas',
  templateUrl: './tarefas.page.html',
  styleUrls: ['./tarefas.page.scss'],
  standalone: false,
})
export class TarefasPage {
  tarefas: Tarefa[] = [];

  modalAberto = false;           // controla se o modal está visível
  aEditar: Tarefa | null = null; // null = criar; senão = editar
  form = { titulo: '', descricao: '', dataLimite: '' };

  constructor(private alertCtrl: AlertController) {}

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
    if (!this.form.titulo.trim()) return; // não deixa guardar sem título

    if (this.aEditar) {
      Object.assign(this.aEditar, this.form); // editar
    } else {
      this.tarefas.push({ id: Date.now(), ...this.form }); // criar
    }
    this.fecharModal();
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
            this.tarefas = this.tarefas.filter(x => x.id !== t.id);
          },
        },
      ],
    });
    await alert.present();
  }
}