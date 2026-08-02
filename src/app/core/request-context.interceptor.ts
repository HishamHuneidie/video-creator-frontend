import { HttpInterceptorFn } from '@angular/common/http';

export const requestContextInterceptor: HttpInterceptorFn = (request, next) => {
  const requestId = globalThis.crypto?.randomUUID?.() ?? `web-${Date.now()}`;
  return next(request.clone({ setHeaders: { 'x-request-id': requestId } }));
};
