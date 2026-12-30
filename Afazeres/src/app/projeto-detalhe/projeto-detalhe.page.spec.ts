import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjetoDetalhePage } from './projeto-detalhe.page';

describe('ProjetoDetalhePage', () => {
  let component: ProjetoDetalhePage;
  let fixture: ComponentFixture<ProjetoDetalhePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjetoDetalhePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
