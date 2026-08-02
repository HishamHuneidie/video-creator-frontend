import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'vaf-root',
  imports: [RouterOutlet],
  template: `
    <a class="skip-link" href="#main-content">Saltar al contenido</a>
    <router-outlet />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
