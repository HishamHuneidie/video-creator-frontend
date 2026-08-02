import { TestBed } from '@angular/core/testing';
import { RuntimeConfigService } from './runtime-config.service';

describe('RuntimeConfigService', () => {
  it('starts with safe local defaults', () => {
    const service = TestBed.inject(RuntimeConfigService);
    expect(service.config().apiBaseUrl).toContain('localhost:3000/api/v1');
    expect(service.config().environment).toBe('local');
  });
});
