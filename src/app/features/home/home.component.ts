import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { HealthService, type HealthStatus } from '../../core/health.service';
import { RuntimeConfigService } from '../../core/runtime-config.service';

type ViewState = 'loading' | 'ready' | 'unavailable';

@Component({
  selector: 'vaf-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  private readonly health = inject(HealthService);
  readonly runtime = inject(RuntimeConfigService);
  readonly state = signal<ViewState>('loading');
  readonly status = signal<HealthStatus | null>(null);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.state.set('loading');
    this.error.set(null);
    this.health
      .readiness()
      .pipe(finalize(() => undefined))
      .subscribe({
        next: (status) => {
          this.status.set(status);
          this.state.set('ready');
        },
        error: (error: unknown) => {
          this.status.set(null);
          this.error.set(error instanceof Error ? error.message : 'La API no está disponible.');
          this.state.set('unavailable');
        },
      });
  }
}
