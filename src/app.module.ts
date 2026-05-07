import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { RouteModule } from './modules/route/route.module';
import { GlobalModule } from './global.module';
import { LoggerMiddleware } from './commons/middlewares/logger.middleware';

@Module({
  imports: [GlobalModule, RouteModule],
  controllers: [],
  providers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
