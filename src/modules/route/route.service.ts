import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { getMapboxConfig, Coordinate, MAPBOX_API } from 'src/commons';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class RouteService {
  constructor(
    private readonly httpService: HttpService,
  ) { }

  async calculateDistance(origin: Coordinate,
    destination: Coordinate,
    profile: 'driving' | 'walking' | 'cycling' | 'driving-traffic' = 'driving') {
    const accessToken = getMapboxConfig().token
    const baseUrl = getMapboxConfig().url

    if (!accessToken) {
      throw new Error('MAPBOX_ACCESS_TOKEN is not defined');
    }

    const coordinates = [
      `${origin.longitude},${origin.latitude}`,
      `${destination.longitude},${destination.latitude}`,
    ].join(';');

    const url = `${baseUrl}${MAPBOX_API.DIRECTIONS_PATH}/${profile}/${coordinates}`;

    const response = await firstValueFrom(
      this.httpService.get(url, {
        params: {
          access_token: accessToken,
          geometries: 'polyline',
          overview: 'full',
        },
      })
    );

    const route = response.data?.routes?.[0];

    if (!route) {
      throw new Error('Route not found');
    }

    return {
      distanceInMeter: route.distance,
      distanceInKm: Number((route.distance / 1000).toFixed(2)),
      durationInSecond: route.duration,
      durationInMinute: Number((route.duration / 60).toFixed(2)),
      durationInHour: Number((route.duration / 3600).toFixed(2)),
      geometry: route.geometry,
    };
  }

}
