import { Component, AfterViewInit, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-map-view',
  imports: [CommonModule, FormsModule],
  templateUrl: './map-view.html',
  styleUrl: './map-view.scss',
  standalone: true
})
export class MapView implements AfterViewInit {
  private map: any;
  private markers: any[] = [];
  private polylines: any[] = [];
  private L: any;

  origin = '';
  destination = '';
  searchLocation = '';
  isBrowser = false;
  routeDistance = '';
  routeDuration = '';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  async ngAfterViewInit() {
    if (this.isBrowser) {
      // Dynamically import Leaflet only in browser
      this.L = await import('leaflet');
      this.initMap();
    }
  }

  private initMap() {
    if (!this.L) return;

    // Fix for default marker icons in Leaflet
    const iconRetinaUrl = 'assets/marker-icon-2x.png';
    const iconUrl = 'assets/marker-icon.png';
    const shadowUrl = 'assets/marker-shadow.png';
    const iconDefault = this.L.icon({
      iconRetinaUrl,
      iconUrl,
      shadowUrl,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      tooltipAnchor: [16, -28],
      shadowSize: [41, 41]
    });
    this.L.Marker.prototype.options.icon = iconDefault;

    // Initialize map centered on Morocco
    this.map = this.L.map('map').setView([33.5731, -7.5898], 6);

    // Add OpenStreetMap tiles
    this.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);
  }

  searchOnMap() {
    if (!this.isBrowser || !this.L || !this.map) return;

    if (!this.searchLocation) {
      alert('Please enter a location to search');
      return;
    }

    // Use Nominatim API for geocoding
    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(this.searchLocation)}`)
      .then(response => response.json())
      .then(data => {
        if (data && data.length > 0) {
          const result = data[0];
          const lat = parseFloat(result.lat);
          const lng = parseFloat(result.lon);
          
          this.map.setView([lat, lng], 13);
          
          // Create circle marker instead of default marker
          const marker = this.L.circleMarker([lat, lng], {
            radius: 8,
            fillColor: '#0ea5e9',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
          })
            .addTo(this.map)
            .bindPopup(`<b>${result.display_name}</b>`)
            .openPopup();
          
          this.markers.push(marker);
        } else {
          alert('Location not found');
        }
      })
      .catch(error => {
        console.error('Error searching location:', error);
        alert('Error searching location');
      });
  }

  clearMarkers() {
    if (!this.isBrowser || !this.map) return;

    // Remove all markers
    this.markers.forEach(marker => {
      if (marker && this.map.hasLayer(marker)) {
        this.map.removeLayer(marker);
      }
    });
    this.markers = [];

    // Remove all polylines
    this.polylines.forEach(polyline => {
      if (polyline && this.map.hasLayer(polyline)) {
        this.map.removeLayer(polyline);
      }
    });
    this.polylines = [];

    // Clear distance info
    this.routeDistance = '';
    this.routeDuration = '';

    // Reset view to Morocco
    this.map.setView([33.5731, -7.5898], 6);
  }

  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    // Haversine formula to calculate distance between two points on Earth
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = this.toRadians(lat2 - lat1);
    const dLon = this.toRadians(lon2 - lon1);
    
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return distance;
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  calculateRoute() {
    if (!this.isBrowser || !this.L || !this.map) return;

    if (!this.origin || !this.destination) {
      alert('Please enter both origin and destination');
      return;
    }

    // Geocode origin
    this.geocodeLocation(this.origin).then(originCoords => {
      if (!originCoords) {
        alert('Origin location not found');
        return;
      }

      // Geocode destination
      this.geocodeLocation(this.destination).then(destCoords => {
        if (!destCoords) {
          alert('Destination location not found');
          return;
        }

        // Clear existing markers
        this.clearMarkers();

        // Add circle markers for origin and destination
        const originMarker = this.L.circleMarker(originCoords, {
          radius: 10,
          fillColor: '#22c55e',
          color: '#fff',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8
        })
          .addTo(this.map)
          .bindPopup('<b>Origin</b><br>' + this.origin)
          .openPopup();
        
        this.markers.push(originMarker);

        const destMarker = this.L.circleMarker(destCoords, {
          radius: 10,
          fillColor: '#ef4444',
          color: '#fff',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8
        })
          .addTo(this.map)
          .bindPopup('<b>Destination</b><br>' + this.destination);
        
        this.markers.push(destMarker);

        // Calculate distance using Haversine formula
        const distance = this.calculateDistance(
          originCoords[0], originCoords[1],
          destCoords[0], destCoords[1]
        );
        
        this.routeDistance = distance.toFixed(2) + ' km';
        
        // Estimate duration (assuming average speed of 60 km/h)
        const durationHours = distance / 60;
        const hours = Math.floor(durationHours);
        const minutes = Math.round((durationHours - hours) * 60);
        
        if (hours > 0) {
          this.routeDuration = `${hours}h ${minutes}min`;
        } else {
          this.routeDuration = `${minutes}min`;
        }

        // Draw a line between origin and destination
        const polyline = this.L.polyline([originCoords, destCoords], {
          color: '#0ea5e9',
          weight: 4,
          opacity: 0.7
        }).addTo(this.map);
        
        this.polylines.push(polyline);

        // Fit map to show the route
        this.map.fitBounds(polyline.getBounds(), { padding: [50, 50] });
      });
    });
  }

  private geocodeLocation(location: string): Promise<[number, number] | null> {
    return fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`)
      .then(response => response.json())
      .then(data => {
        if (data && data.length > 0) {
          return [parseFloat(data[0].lat), parseFloat(data[0].lon)] as [number, number];
        }
        return null;
      })
      .catch(error => {
        console.error('Error geocoding location:', error);
        return null;
      });
  }
}
