import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatGridListModule } from "@angular/material/grid-list";
import { LoadingSpinner } from "./loading-spinner/loading-spinner";
import { AvailablePlaces } from "./places/avaliable-places/available-places";
import { UserPlaces } from "./places/user-places/user-places";

@Component({
  selector: "app-root",
  imports: [AvailablePlaces, UserPlaces, NgOptimizedImage, MatGridListModule, MatExpansionModule, LoadingSpinner],
  templateUrl: "./app.html",
  styleUrl: "./app.scss",
})
export class App {}
