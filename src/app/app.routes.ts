import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Routes, RouterOutlet, RouterLink } from '@angular/router';

/**
 * 1. Componente da Rota: PainelPrincipalComponent
 * Este é o componente que será carregado na rota '/painel-principal'.
 */
@Component({
  // Nota: Não precisa de selector, pois será carregado via rota.
  template: `
    <div class="p-8 bg-white rounded-xl shadow-lg m-6">
      <h2 class="text-3xl font-semibold text-indigo-700 mb-4">Bem-vindo ao Painel Principal!</h2>
      <p class="text-gray-600">
        Este é o conteúdo da sua rota principal, carregado através do RouterOutlet.
      </p>
      <div class="mt-4 p-3 bg-indigo-50 border border-indigo-200 text-indigo-800 rounded-lg">
        <code class="font-mono">Caminho da Rota: /painel-principal</code>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        padding: 1rem;
      }
    `,
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PainelPrincipalComponent {}

/**
 * 2. Definição das Rotas
 * Esta array define as rotas do seu aplicativo.
 */
export const routes: Routes = [
  // Rota para o Painel Principal
  { path: 'painel-principal', component: PainelPrincipalComponent },
  // Rota de Redirecionamento: Redireciona a raiz ('/') para o Painel Principal
  { path: '', redirectTo: '/painel-principal', pathMatch: 'full' },
  // Rota Curinga (opcional, mas recomendado)
  {
    path: '**',
    templates
    : `<div class="p-8 text-center text-red-600">Página Não Encontrada (404)</div>`,
  },
];

/**
 * 3. Componente Raiz (App)
 * Este componente configura o layout e usa o <router-outlet>
 * para exibir os componentes roteados.
 */
@Component({
  selector: 'app-root',
  template: `
    <div class="min-h-screen bg-gray-100 flex flex-col items-center">
      <!-- Cabeçalho de Navegação -->
      <header class="w-full bg-gray-800 text-white shadow-xl p-4">
        <nav class="max-w-4xl mx-auto flex space-x-6">
          <a
            [routerLink]="['/painel-principal']"
            class="p-2 rounded-lg hover:bg-indigo-600 transition duration-150 font-medium"
            >Painel Principal</a
          >
          <a
            [routerLink]="['/outra-rota']"
            class="p-2 rounded-lg hover:bg-indigo-600 transition duration-150 font-medium"
            >Outra Rota (404)</a
          >
        </nav>
      </header>

      <!-- Router Outlet: Onde os componentes roteados serão exibidos -->
      <main class="w-full max-w-4xl flex-grow">
        <router-outlet></router-outlet>
      </main>

      <!-- Rodapé Simples -->
      <footer class="w-full text-center p-4 bg-gray-300 text-gray-700 text-sm mt-auto">
        Angular Standalone App com Roteamento
      </footer>
    </div>
  `,
  styles: [],
  standalone: true,
  // Importa as funcionalidades de roteamento para uso no template (<router-outlet>, [routerLink])
  imports: [RouterOutlet, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {} // A classe App é o componente raiz (app-root)
