import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

// =================================================================
// 1. Componente Standalone: RodapeComponent
// =================================================================
@Component({
  selector: 'app-rodape',
  standalone: true,
  template: `
    <footer class="bg-gray-800 text-white p-4 text-center mt-auto shadow-inner">
      <div class="max-w-6xl mx-auto">
        <p class="text-sm">
          &copy; {{ currentYear() }} {{ nomeLoja() }}. Todos os direitos reservados.
        </p>
        <p class="text-xs text-gray-400 mt-1">Desenvolvido com Angular Standalone.</p>
      </div>
    </footer>
  `,
  styles: [``],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RodapeComponent {
  currentYear = signal(new Date().getFullYear());
  nomeLoja = signal('Loja de Jogos');
}

// =================================================================
// 2. Componente Standalone: MenuComponent
// =================================================================
@Component({
  selector: 'app-menu',
  standalone: true,
  template: `
    <nav class="bg-indigo-600 p-4 shadow-lg sticky top-0 z-10">
      <div class="max-w-6xl mx-auto flex justify-between items-center">
        <h1 class="text-2xl font-bold text-white tracking-wider cursor-pointer">
          {{ nomeLoja() }}
        </h1>
        <div class="flex space-x-4">
          <a href="#" class="text-white hover:text-indigo-200 transition duration-150 p-2 rounded-md">Home</a>
          <a href="#" class="text-white hover:text-indigo-200 transition duration-150 p-2 rounded-md">Produtos</a>
          <a href="#" class="text-white hover:bg-indigo-700 bg-indigo-700 transition duration-150 p-2 rounded-md font-medium">Conta</a>
        </div>
      </div>
    </nav>
  `,
  styles: [``],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuComponent {
  nomeLoja = signal('Loja de Jogos');
}

// =================================================================
// 3. Componente Raiz (AppComponent)
// =================================================================
@Component({
  selector: 'app-root',
  standalone: true,
  // Template e Estilos inline substituindo templateUrl e styleUrl
  template: `
    <!-- Layout principal: Menu, Conteúdo e Rodapé -->
    <div class="min-h-screen flex flex-col bg-gray-50">
      <!-- Menu -->
      <app-menu />

      <!-- Conteúdo Principal/RouterOutlet -->
      <main class="flex-grow p-4 md:p-8 max-w-6xl w-full mx-auto">
        <h2 class="text-4xl font-extrabold text-gray-800 mb-6 border-b pb-2">
          {{ title() }}
        </h2>

        <div class="p-6 bg-white rounded-lg shadow-md border border-gray-200">
          <p class="text-gray-600">
            O conteúdo da rota principal (como o catálogo de jogos) seria exibido aqui.
            O <code class="font-mono text-sm bg-gray-100 p-1 rounded">router-outlet</code> está pronto para carregar suas rotas.
          </p>
          <!-- RouterOutlet: Onde o conteúdo das rotas é carregado -->
          <router-outlet></router-outlet>
        </div>

        <section class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white p-5 rounded-lg shadow-sm border border-l-4 border-indigo-500">
            <h3 class="text-lg font-semibold text-indigo-700">Performance</h3>
            <p class="text-gray-500 text-sm">Componentes standalone e ChangeDetectionStrategy.OnPush.</p>
          </div>
          <div class="bg-white p-5 rounded-lg shadow-sm border border-l-4 border-indigo-500">
            <h3 class="text-lg font-semibold text-indigo-700">Reutilização</h3>
            <p class="text-gray-500 text-sm">Menu e Rodapé isolados, prontos para qualquer página.</p>
          </div>
          <div class="bg-white p-5 rounded-lg shadow-sm border border-l-4 border-indigo-500">
            <h3 class="text-lg font-semibold text-indigo-700">Modernidade</h3>
            <p class="text-gray-500 text-sm">Uso da sintaxe mais recente do Angular e Tailwind CSS.</p>
          </div>
        </section>
      </main>

      <!-- Rodapé -->
      <app-rodape />
    </div>
  `,
  styles: [
    // Usando styles: [] inline, conforme a regra de arquivo único
  ],
  // Importa todas as dependências standalone
  imports: [
    CommonModule,
    RouterOutlet,
    MenuComponent, // Importa o componente Menu definido acima
    RodapeComponent // Importa o componente Rodapé definido acima
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // Alterado para 'signal' para manter a consistência com o estado moderno do Angular
  title = signal('Página Inicial da Loja de Jogos');
}
