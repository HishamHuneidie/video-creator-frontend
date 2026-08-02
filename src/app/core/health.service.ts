import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RuntimeConfigService } from './runtime-config.service';

export interface HealthStatus {
  status: 'ok' | 'degraded';
  version: string;
  checks?: Record<string, 'up' | 'down' | 'disabled'>;
}

@Injectable({ providedIn: 'root' })
export class HealthService {
  private readonly http = inject(HttpClient);
  private readonly runtimeConfig = inject(RuntimeConfigService);

  readiness(): Observable<HealthStatus> {
    return this.http.get<HealthStatus>(`${this.runtimeConfig.config().apiBaseUrl}/health/ready`);
  }
}
