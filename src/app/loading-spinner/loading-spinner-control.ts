import { Injectable, signal } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class LoadingSpinnerControl {
  isLoading$ = new BehaviorSubject<boolean>(false);
  private activeRequests = signal<number>(0);

  show() {
    this.activeRequests.update((prev) => prev + 1);
    if (this.activeRequests() === 1) {
      this.isLoading$.next(true);
    }
  }
  hide() {
    this.activeRequests.update((prev) => prev - 1);
    if (this.activeRequests() <= 0) {
      this.activeRequests.set(0);
      this.isLoading$.next(false);
    }
  }
}
