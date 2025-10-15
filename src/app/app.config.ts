import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; // <-- ADICIONADO: Necessário para serviços HTTP

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Não precisamos de provideBrowserGlobalErrorListeners nem provideZoneChangeDetection por padrão
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Configura o roteamento da aplicação
    provideRouter(routes),

    // Configura o serviço HTTP para toda a aplicação (essencial para o ProdutoService)
    provideHttpClient() // <-- ESSENCIAL
  ]
};
