import { HttpClient } from "@angular/common/http";
import { Component, computed, DestroyRef, inject, type OnInit, signal } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import type { Place } from "../place.model";
import { Places } from "../places";
import { PlacesContainer } from "../places-container/places-container";
import { PlacesDataControl } from "../places-data-control";

@Component({
  selector: "app-available-places",
  imports: [PlacesContainer, Places],
  templateUrl: "./available-places.html",
  styleUrl: "./available-places.scss",
})
export class AvailablePlaces implements OnInit {
  protected places = signal<Place[] | undefined>(undefined);
  private snackBar = inject(MatSnackBar);
  private placesDataControl = inject(PlacesDataControl);
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.loadAvailablePlaces();
  }

  selectPlace(place: Place) {
    const subscription = this.placesDataControl.addPlaceToUserPlaces(place).subscribe();

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  private loadAvailablePlaces() {
    const subscription = this.placesDataControl.loadAvailablePlaces().subscribe({
      next: (places) => {
        this.places.set(places);
      },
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
}
