import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <main class="min-h-screen flex flex-col justify-end bg-gray-50">
      <div class="flex-grow flex items-center justify-center">
        <h1 class="text-3xl font-bold text-gray-700 p-8">
          Conteúdo Principal do Aplicativo
        </h1>
      </div>
      <footer class="bg-gray-800 text-white shadow-xl p-6 md:p-8 w-full">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-center md:text-left">
          <div class="text-sm text-gray-300">
            &copy; {{ currentYear }} Sua Empresa. Todos os direitos reservados.
          </div>
          <div class="flex space-x-6 text-sm">
            <a href="#" class="text-gray-300 hover:text-indigo-400 transition duration-150">Termos de Uso</a>
            <a href="#" class="text-gray-300 hover:text-indigo-400 transition duration-150">Política de Privacidade</a>
            <a href="#" class="text-gray-300 hover:text-indigo-400 transition duration-150">Contato</a>
          </div>
          <div class="flex space-x-4">
            <!-- Ícones SVG... -->
          </div>
        </div>
      </footer>
    </main>
  `,
  styles: [],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App { // <-- CRUCIAL: 'export' permite a importação
  currentYear: number = new Date().getFullYear();
}
