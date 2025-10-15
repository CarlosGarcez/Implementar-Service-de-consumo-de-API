import { ProdutoService } from './../../servicos/produto';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';


 // CONFIRA O CAMINHO

@Component({
  selector: 'app-cadastroproduto',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './cadastroproduto.html',
  styleUrl: './cadastroproduto.css'
})
export class CadastroProdutoComponent implements OnInit {

  produto: any = {
    id: null,
    produto: '',
    descricao: '',
    foto: '',
    preco: null
  };

  constructor(
    private produtoService: ProdutoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Busca o 'id' da URL, que vem como string ou null
    const idParam = this.route.snapshot.paramMap.get('id');

    // CORREÇÃO: Converte o ID para número de forma segura
    // O operador '| 0' garante que, se for null ou NaN, o valor será 0, evitando que a chamada
    // ao obterProdutoPorId(0) seja feita (ou dependendo da sua API, quebre).
    const id = Number(idParam) || 0;

    // Se o ID for válido (maior que zero), busca os dados para edição
    if (id > 0) {
      this.produtoService.obterProdutoPorId(id).subscribe({
        next: (dados) => {
          this.produto = dados;
        },
        error: (err) => {
          console.error('Erro ao buscar produto para edição:', err);
          alert('Erro ao carregar dados do produto.');
        }
      });
    }
  }

  salvarProduto(): void {
    if (this.produto.id) {
      // Lógica de ATUALIZAÇÃO (PUT/PATCH)
      this.produtoService.atualizarProduto(this.produto.id, this.produto).subscribe({
        next: () => {
          alert('Produto atualizado com sucesso!');
          this.router.navigate(['/painel-principal']);
        },
        error: (err) => {
          console.error('Erro ao atualizar produto:', err);
          alert('Erro ao atualizar produto. Verifique o console.');
        }
      });
    } else {
      // Lógica de CADASTRO (POST)
      this.produtoService.adicionarProduto(this.produto).subscribe({
        next: () => {
          alert('Produto cadastrado com sucesso!');
          this.router.navigate(['/painel-principal']);
        },
        error: (err) => {
          console.error('Erro ao cadastrar produto:', err);
          alert('Erro ao cadastrar produto. Verifique o console.');
        }
      });
    }
  }
}
