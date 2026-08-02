import { Injectable, signal } from '@angular/core';

export interface RuntimeConfig {
  apiBaseUrl: string;
  environment: string;
}

const safeDefaults: RuntimeConfig = {
  apiBaseUrl: 'http://localhost:3000/api/v1',
  environment: 'local',
};

@Injectable({ providedIn: 'root' })
export class RuntimeConfigService {
  private readonly state = signal<RuntimeConfig>(safeDefaults);
  readonly config = this.state.asReadonly();

  async load(): Promise<void> {
    try {
      const response = await fetch('/config/runtime-config.json', {
        cache: 'no-store',
        headers: { accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`Runtime config returned HTTP ${response.status}`);
      const candidate = (await response.json()) as Partial<RuntimeConfig>;
      if (!candidate.apiBaseUrl || !candidate.environment) {
        throw new Error('Runtime config is incomplete');
      }
      this.state.set({ apiBaseUrl: candidate.apiBaseUrl, environment: candidate.environment });
    } catch (error: unknown) {
      console.warn('Using local runtime configuration defaults', error);
      this.state.set(safeDefaults);
    }
  }
}
