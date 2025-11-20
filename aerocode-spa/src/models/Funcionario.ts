import { NivelPermissao } from '../enums/NivelPermissao';

export class Funcionario {
  id: number;
  nome: string;
  telefone: string;
  endereco: string;
  usuario: string;
  senha: string;
  nivelPermissao: NivelPermissao;

  constructor(id: number, nome: string, telefone: string, endereco: string, usuario: string, senha: string, nivelPermissao: NivelPermissao) {
    this.id = id;
    this.nome = nome;
    this.telefone = telefone;
    this.endereco = endereco;
    this.usuario = usuario;
    this.senha = senha;
    this.nivelPermissao = nivelPermissao;
  }

  autenticar(usuario: string, senha: string): boolean {
    return this.usuario === usuario && this.senha === senha;
  }

  salvar(): string {
    return JSON.stringify(this);
  }

  static carregar(dados: string): Funcionario {
    const obj = JSON.parse(dados);
    return new Funcionario(obj.id, obj.nome, obj.telefone, obj.endereco, obj.usuario, obj.senha, obj.nivelPermissao);
  }
}
