import { Component } from '@angular/core';

@Component({
  selector: 'app-property-card',
  imports: [],
  templateUrl: './property-card.html',
  styleUrl: './property-card.css'
})
export class PropertyCard {
Property :any =
{
  id: 1,
  name: 'Luxury Apartment',
  location: 'Downtown', 
  price: 250000,
  type: 'Apartment',
  imageUrl: 'images/home.jpg',
}
}
