import { ComponentFixture, TestBed } from '@angular/core/testing';
// Importamos a classe 'App' que é o seu componente standalone
import { App } from './rodape';

// Renomeado para refletir a funcionalidade do componente sendo testado
describe('Rodape Component', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Importa o componente standalone 'App' diretamente
      imports: [App]
    })
    .compileComponents();

    // Cria e instancia o componente 'App'
    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // CORREÇÃO: currentYear é um Signal (Sinal) e deve ser chamado como função para obter o valor
  it('should have the correct currentYear signal value', () => {
    const currentYear = new Date().getFullYear();
    // Chamamos o signal com parênteses: component.currentYear()
    expect(component.currentYear()).toBe(currentYear);
  });

  it('should display the current year in the footer', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const yearText = new Date().getFullYear().toString();
    // Verifica se o texto do rodapé contém o ano atual
    expect(compiled.querySelector('footer')?.textContent).toContain(yearText);
  });
});
