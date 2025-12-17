import type { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { finalize, type Observable } from "rxjs";
import { LoadingSpinnerControl } from "./loading-spinner-control";

@Injectable()
export class LoadingSpinnerInterceptor implements HttpInterceptor {
  private loadingSpinnerControl = inject(LoadingSpinnerControl);
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.loadingSpinnerControl.show();
    return next.handle(req).pipe(finalize(() => this.loadingSpinnerControl.hide()));
  }
}
