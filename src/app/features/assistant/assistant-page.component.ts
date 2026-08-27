import { AsyncPipe, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PokemonAssistantService } from './pokemon-assistant.service';

@Component({
  selector: 'app-assistant-page',
  imports: [AsyncPipe, RouterLink, TitleCasePipe],
  templateUrl: './assistant-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AssistantPageComponent {
  private readonly assistant = inject(PokemonAssistantService);
  readonly viewModel$ = this.assistant.viewModel$;

  ask(event: SubmitEvent): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const question = new FormData(form).get('question');

    if (typeof question === 'string' && this.assistant.ask(question)) {
      form.reset();
    }
  }

  askSuggestion(question: string): void {
    this.assistant.ask(question);
  }
}
