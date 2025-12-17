import { HttpClient } from "@angular/common/http";
import { Injectable, inject, signal } from "@angular/core";
import { catchError, map, tap, throwError } from "rxjs";
import type { Place } from "./place.model";

@Injectable({
  providedIn: "root",
})
export class PlacesDataControl {
  private userPlaces = signal<Place[]>([]);
  private httpClient = inject(HttpClient);

  loadedUserPlaces = this.userPlaces.asReadonly();

  loadAvailablePlaces() {
    return this.fetchPlaces(
      "http://localhost:3000/places",
      "Something went wrong fetching your available places. Please try again later.",
    );
  }
  loadUserPlaces() {
    return this.fetchPlaces(
      "http://localhost:3000/user-places",
      "Something went wrong fetching your favourite places. Please try again later.",
    ).pipe(
      tap({
        next: (userPlaces) => {
          if (userPlaces) {
            return this.userPlaces.set(userPlaces);
          }
        },
      }),
    );
  }

  addPlaceToUserPlaces(place: Place) {
    const prevPlaces = this.userPlaces();

    if (!prevPlaces.some((p) => p.id === place.id)) {
      this.userPlaces.set([...prevPlaces, place]);
    }

    return this.httpClient.put("http://localhost:3000/user-places", { placeId: place.id }).pipe(
      catchError((error) => {
        this.userPlaces.set(prevPlaces);
        return throwError(() => new Error("Failed to store selected place."));
      }),
    );
  }

  removeUserPlace(place: Place) {
    const prevPlaces = this.userPlaces();
    if (prevPlaces.some((p) => p.id === place.id)) {
      this.userPlaces.set(prevPlaces.filter((prevPlace) => prevPlace.id !== place.id));
    }

    return this.httpClient.delete(`http://localhost:3000/user-places/${place.id}`).pipe(
      catchError((error) => {
        this.userPlaces.set(prevPlaces);
        return throwError(() => new Error("Failed to remove selected place."));
      }),
    );
  }

  private fetchPlaces(url: string, errorMessage: string) {
    return this.httpClient
      .get<{ places: Place[] }>(url, {
        observe: "response",
      })
      .pipe(
        map((response) => response.body?.places),
        catchError((err) =>
          throwError(() => {
            return new Error(errorMessage);
          }),
        ), // angular subscribe ထဲက error: ()=>{} နဲ့လည်းအဆင်ပြေတယ်။
      );
  }
}
