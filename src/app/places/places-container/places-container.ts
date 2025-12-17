import { Component, input } from "@angular/core";
import { MatExpansionModule } from "@angular/material/expansion";

@Component({
  selector: "app-places-container",
  imports: [MatExpansionModule],
  templateUrl: "./places-container.html",
  styleUrl: "./places-container.scss",
})
export class PlacesContainer {}
