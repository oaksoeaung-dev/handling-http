import { NgOptimizedImage } from "@angular/common";
import { Component, input, output } from "@angular/core";
import type { Place } from "./place.model";

@Component({
  selector: "app-places",
  imports: [NgOptimizedImage],
  templateUrl: "./places.html",
  styleUrl: "./places.scss",
})
export class Places {
  places = input.required<Place[]>();
  selectPlace = output<Place>();

  onSelectPlace(place: Place) {
    this.selectPlace.emit(place);
  }
}
