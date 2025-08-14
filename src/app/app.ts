import { Component } from '@angular/core';
import { PropertyList } from './property/property-list/property-list';
import { PropertyCard } from './property/property-card/property-card';
import { NavBar } from './property/nav-bar/nav-bar';

@Component({
  selector: 'app-root',
  imports: [PropertyCard,PropertyList,NavBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'property-management-system';
}

