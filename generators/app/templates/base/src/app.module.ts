import { MiddlewareConsumer, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RequestLoggingMiddleware } from './helpers/request';
import { ResponseInterceptor } from './helpers/response';
import { AllExceptionsFilter } from './helpers/httpExceptionFilter';
import { GlobalModule } from './common/global.module';
import { AppController } from './app.controller';<% if (includeSwagger) { %>
import { ServeStaticModule } from '@nestjs/serve-static';
import * as path from 'path';<% } %><% if (includePostgreSQL || includeMongoDB) { %>
import { TypeOrmModule } from '@nestjs/typeorm';<% } %><% if (includePostgreSQL && includeSampleEntity) { %>
import { User } from './entities/User.entity';<% } %><% if (includeMongoDB && includeSampleEntity) { %>
import { Log } from './entities/Log.model';<% } %><% if (includeCronJobs) { %>
import { ScheduleModule } from '@nestjs/schedule';<% } %><% if (includeRedis) { %>
import { RedisModule } from './modules/redis/redis.module';<% } %><% if (includeEventEmitters) { %>
import { EventEmitterModule } from '@nestjs/event-emitter';<% } %><% if (includeJWT) { %>
import { AuthModule } from './modules/auth/auth.module';<% } %><% if (includeSampleEntity) { %>
import { UserModule } from './modules/user/user.module';<% } %>

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),<% if (includePostgreSQL) { %>
    TypeOrmModule.forRootAsync({
      name: 'default',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const dbConfig = {
          type: 'postgres' as const,
          host: configService.getOrThrow<string>('DB_HOST'),
          port: configService.getOrThrow<number>('DB_PORT'),
          username: configService.getOrThrow<string>('DB_USERNAME'),
          password: configService.getOrThrow<string>('DB_PASSWORD'),
          database: configService.getOrThrow<string>('DB_NAME'),<% if (includeSampleEntity) { %>
          entities: [User],<% } else { %>
          entities: [],<% } %>
          synchronize: false,
          migrations: ['dist/migrations/*{.ts,.js}'],
        };

        // Add SSL configuration conditionally based on ALLOW_SSL environment variable
        if (configService.get('ALLOW_SSL') === 'true') {
          dbConfig['ssl'] = {
            rejectUnauthorized:
              configService.get('DB_REJECT_UNAUTHORIZED') === 'true',
          };
        }

        return dbConfig;
      },
    }),<% } %><% if (includeMongoDB) { %>
    TypeOrmModule.forRootAsync({
      name: 'mongodb',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        type: 'mongodb',
        url: configService.getOrThrow<string>('MONGODB_URI'),<% if (includeSampleEntity) { %>
        entities: [Log],<% } else { %>
        entities: [],<% } %>
        synchronize: true,
        autoLoadEntities: true,
        database: configService.getOrThrow<string>('MONGODB_DATABASE'),
      }),
    }),<% } %><% if (includeRedis) { %>
    RedisModule.forRoot({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      password: process.env.REDIS_PASSWORD,
      tls: process.env.REDIS_TLS === 'true',
      isCluster: process.env.IS_REDIS_CLUSTER === 'true',
    }),<% } %><% if (includeCronJobs) { %>
    ScheduleModule.forRoot(),<% } %><% if (includeSwagger) { %>
    ServeStaticModule.forRoot({
      rootPath: path.join(__dirname, '../logs'),
      serveRoot: '/logs',
    }),<% } %><% if (includeEventEmitters) { %>
    EventEmitterModule.forRoot({
      wildcard: true,
      maxListeners: 10,
    }),<% } %>
    GlobalModule,<% if (includeJWT) { %>
    AuthModule,<% } %><% if (includeSampleEntity) { %>
    UserModule,<% } %>
  ],
  controllers: [AppController],
  providers: [
    {
      provide: 'APP_FILTER',
      useClass: AllExceptionsFilter,
    },
    {
      provide: 'APP_INTERCEPTOR',
      useClass: ResponseInterceptor,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggingMiddleware).forRoutes('*');
  }
}
