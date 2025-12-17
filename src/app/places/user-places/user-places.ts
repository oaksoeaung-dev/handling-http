import { HttpClient } from "@angular/common/http";
import { Component, DestroyRef, inject, type OnInit } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import type { Place } from "../place.model";
import { Places } from "../places";
import { PlacesContainer } from "../places-container/places-container";
import { PlacesDataControl } from "../places-data-control";

@Component({
  selector: "app-user-places",
  imports: [PlacesContainer, Places],
  templateUrl: "./user-places.html",
  styleUrl: "./user-places.scss",
})
export class UserPlaces implements OnInit {
  private httpClient = inject(HttpClient);
  private snackBar = inject(MatSnackBar);
  private destroyRef = inject(DestroyRef);
  private placesDataControl = inject(PlacesDataControl);
  protected places = this.placesDataControl.loadedUserPlaces;

  ngOnInit() {
    const subscription = this.placesDataControl.loadUserPlaces().subscribe({
      error: (error: Error) => {
        this.snackBar.open(error.message, undefined, {
          horizontalPosition: "right",
          verticalPosition: "bottom",
          duration: 3000,
        });
      },
    });
    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  onRemoverPlace(place: Place) {
    const subscription = this.placesDataControl.removeUserPlace(place).subscribe();
    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  private example() {
    const subscription = this.httpClient
      .get<{ places: Place[] }>("http://localhost:3000/user-places", {
        observe: "response",
      })
      .subscribe({
        error: (error: Error) => {
          this.snackBar.open(error.message, undefined, {
            horizontalPosition: "right",
            verticalPosition: "bottom",
            duration: 3000,
          });
        },
        complete: () => {},
      });
    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }
}
