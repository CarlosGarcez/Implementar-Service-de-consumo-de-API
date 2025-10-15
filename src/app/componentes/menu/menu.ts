import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-root',
  // Definindo o template inline para seguir a regra de arquivo único
  template: `
    <main class="min-h-screen flex flex-col justify-end bg-gray-50">
      <!-- Conteúdo principal de exemplo -->
      <div class="flex-grow flex items-center justify-center">
        <h1 class="text-3xl font-bold text-gray-700 p-8">
          Conteúdo Principal do Aplicativo
        </h1>
      </div>

      <!-- Rodapé (Footer) corrigido e estilizado com Tailwind -->
      <footer class="bg-gray-800 text-white shadow-xl p-6 md:p-8 w-full">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-center md:text-left">

          <!-- Seção de Direitos Autorais e Ano -->
          <div class="text-sm text-gray-300">
            &copy; {{ currentYear }} Sua Empresa. Todos os direitos reservados.
          </div>

          <!-- Links de Navegação -->
          <div class="flex space-x-6 text-sm">
            <a href="#" class="text-gray-300 hover:text-indigo-400 transition duration-150">Termos de Uso</a>
            <a href="#" class="text-gray-300 hover:text-indigo-400 transition duration-150">Política de Privacidade</a>
            <a href="#" class="text-gray-300 hover:text-indigo-400 transition duration-150">Contato</a>
          </div>

          <!-- Ícones de Mídia Social (Exemplo) -->
          <div class="flex space-x-4">
            <a href="#" class="text-gray-300 hover:text-indigo-400 transition duration-150">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.258 1H.742C.333 1 0 1.333 0 1.742v20.516c0 .41.333.742.742.742h11.23V14.12h-3.37v-3.906h3.37v-2.9c0-3.344 2.043-5.178 5.06-5.178 1.442 0 2.67.107 3.033.155v3.52l-2.083.001c-1.638 0-1.956.778-1.956 1.928v2.522h3.906l-.507 3.906h-3.399V23h6.73c.41 0 .742-.333.742-.742V1.742c0-.409-.333-.742-.742-.742z"/></svg>
            </a>
            <a href="#" class="text-gray-300 hover:text-indigo-400 transition duration-150">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.337 1.411H5.663c-2.348 0-4.252 1.904-4.252 4.252v12.673c0 2.348 1.904 4.252 4.252 4.252h12.673c2.348 0 4.252-1.904 4.252-4.252V5.663c0-2.348-1.904-4.252-4.252-4.252zM12 18.25c-3.464 0-6.25-2.786-6.25-6.25S8.536 5.75 12 5.75s6.25 2.786 6.25 6.25-2.786 6.25-6.25 6.25zM17.76 5.75a1.2 1.2 0 100-2.4 1.2 1.2 0 000 2.4z"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </main>
  `,
  // Estilos inline são opcionais, mas úteis para ajustes finos.
  styles: [
    // Você pode adicionar CSS adicional aqui se necessário.
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // Propriedade para obter o ano atual dinamicamente
  currentYear: number = new Date().getFullYear();
}
