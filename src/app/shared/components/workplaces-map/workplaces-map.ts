import {Component, computed, ElementRef, inject, viewChild} from '@angular/core';
import {GoogleMap, MapMarker} from '@angular/google-maps';
import {ScriptsRegister} from '../../services/scripts-register';
import {toSignal} from '@angular/core/rxjs-interop';
import {ResourceLoader} from '../resource-loader/resource-loader.directive';
import {DashboardService} from '../../services/dashboard.service';
import {MatCard} from '@angular/material/card';
import {MatFormField, MatPrefix} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatIcon} from '@angular/material/icon';
import {CountBar} from '../count-bar/count-bar';
import {environment} from '../../../../environments/environment';

const gMapApi = `https://maps.googleapis.com/maps/api/js?key=${environment.gMapsApiKey}&libraries=places`;

@Component({
  selector: 'app-workplaces-map',
  imports: [
    GoogleMap,
    ResourceLoader,
    MapMarker,
    MatCard,
    MatFormField,
    MatInput,
    MatIcon,
    MatPrefix,
    CountBar,
  ],
  templateUrl: './workplaces-map.html',
  styleUrl: './workplaces-map.scss',
})
export class WorkplacesMap {
  private readonly scriptsRegister = inject(ScriptsRegister);
  private readonly dashboardService = inject(DashboardService);

  private readonly searchField = viewChild<ElementRef<HTMLInputElement>>('search');
  readonly scriptLoaded = toSignal(this.scriptsRegister.addScript(gMapApi));

  readonly markerIcon = computed<google.maps.Icon | null>(() => {
    if (this.scriptLoaded()) {
      return {
        url: '/workplace-map-pin-flow.svg',
        anchor: new google.maps.Point(24, 24)
      };
    }

    return null;
  });

  readonly workPlacesResource = this.dashboardService.workplaces();

  readonly center: google.maps.LatLngLiteral = { lat: 42.6977, lng: 23.3219 };
  readonly mapOptions = computed<google.maps.MapOptions>(() => {
    if (this.scriptLoaded()) {
      return {
        styles: [
          { stylers: [{ saturation: -100 }] },
          { featureType: 'poi', stylers: [{ visibility: 'off' }] },
          { featureType: 'transit', stylers: [{ visibility: 'off' }] },
          { featureType: 'road', elementType: 'geometry', stylers: [{ lightness: 50 }] },
        ],
        disableDefaultUI: true,
        fullscreenControl: true,
        fullscreenControlOptions: {position: google.maps.ControlPosition.BOTTOM_RIGHT}
      };
    }

    return {};
  });

  onMapInit(map: google.maps.Map) {
    const searchInput = this.searchField()?.nativeElement as HTMLInputElement;
    const ac = new google.maps.places.Autocomplete(searchInput);
    ac.addListener('place_changed', () => {
      const place = ac.getPlace();
      if (!place.geometry) return;

      if (place.geometry.viewport) {
        map.fitBounds(place.geometry.viewport);
      } else {
        map.setCenter(place.geometry.location!);
        map.setZoom(14);
      }
    });
  }
}
