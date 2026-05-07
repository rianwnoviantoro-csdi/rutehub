import { Body, Controller, Post } from '@nestjs/common';
import { RouteService } from './route.service';
import type { Coordinate } from 'src/commons';

@Controller('route')
export class RouteController {
  constructor(private readonly routeService: RouteService) {}

  @Post()
  async calculateRoute(
    @Body('origin') origin: Coordinate,
    @Body('destination') destination: Coordinate,
    @Body('profile') profile: 'driving' | 'walking' | 'cycling' | 'driving-traffic' = 'driving',
  ) {
    return this.routeService.calculateDistance(origin, destination, profile)
  }
}
