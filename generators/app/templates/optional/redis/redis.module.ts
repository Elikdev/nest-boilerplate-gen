import { DynamicModule, Global, Module } from '@nestjs/common';
import { RedisService } from './redis.service';
import { RedisConfig } from './redis.config';
import { REDIS_CLIENT } from './redis.constants';
import * as Redis from 'ioredis';

@Global()
@Module({})
export class RedisModule {
  static forRoot(config: RedisConfig): DynamicModule {
    return {
      module: RedisModule,
      providers: [
        {
          provide: REDIS_CLIENT,
          useFactory: () => {
            if (config.isCluster) {
              const parseRedisNodes = (
                envString: string,
              ): Redis.ClusterNode[] => {
                return envString.split(',').map((node) => {
                  const [host, port] = node.split(':');
                  return { host, port: parseInt(port, 10) };
                });
              };
              const nodes = parseRedisNodes(
                process.env.REDIS_CLUSTER_NODES || '',
              );
              console.log('Connecting to Redis Cluster:', nodes);
              return new Redis.Cluster(nodes, {
                redisOptions: {
                  password: config.password,
                  tls: config.tls ? {} : undefined,
                },
              });
            } else {
              console.log('Connecting to Redis Single Instance:', {
                host: config.host,
                port: config.port,
              });
              return new Redis.Redis({
                host: config.host,
                port: config.port,
                password: config.password,
                tls: config.tls ? {} : undefined,
              });
            }
          },
        },
        RedisService,
      ],
      exports: [RedisService],
    };
  }
}
