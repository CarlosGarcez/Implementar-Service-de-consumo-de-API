import { Injectable, signal, computed, Signal } from '@angular/core';

// Interface Produto (reutilizada para tipagem)
interface Produto {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  fotoUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  // Dados mockados usando Signals
  private produtos = signal<Produto[]>([
    { id: 1, nome: 'Cyberpunk 2077', descricao: 'RPG de ação futurista.', preco: 250.99, fotoUrl: '' },
    { id: 2, nome: 'Elden Ring', descricao: 'RPG de fantasia épica.', preco: 199.90, fotoUrl: '' },
  ]);

  constructor() {
    console.log('ProdutoService inicializado.');
  }

  /**
   * Retorna os produtos como um Signal de leitura (readonly).
   * @returns Signal<Produto[]>
   */
  getProdutos(): Signal<Produto[]> {
    return this.produtos.asReadonly();
  }
}
