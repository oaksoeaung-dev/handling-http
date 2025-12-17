import { Component, inject, type OnDestroy, type OnInit, signal } from "@angular/core";
import { MatProgressSpinner } from "@angular/material/progress-spinner";
import { Observable, type Subscription } from "rxjs";
import { LoadingSpinnerControl } from "./loading-spinner-control";

@Component({
  selector: "app-loading-spinner",
  imports: [MatProgressSpinner],
  templateUrl: "./loading-spinner.html",
  styleUrl: "./loading-spinner.scss",
})
export class LoadingSpinner implements OnDestroy {
  protected loading = signal<boolean>(false);
  private loadingSpinnerControl = inject(LoadingSpinnerControl);
  private subscription: Subscription;

  constructor() {
    this.subscription = this.loadingSpinnerControl.isLoading$.subscribe((x) => {
      this.loading.set(x);
    });
  }
  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
