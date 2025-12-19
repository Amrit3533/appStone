import { MiddlewareConsumer, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserContextMiddleware } from './user-context.middleware';
import { IssuesModule } from './issues/issues.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, IssuesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(UserContextMiddleware).forRoutes('*');
  }
}
