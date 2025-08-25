import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';

const configService = new ConfigService();

export const MongoDataSource = new DataSource({
  type: 'mongodb',
  url: configService.getOrThrow<string>('MONGODB_URI'),
  entities: ['src/**/*.model{.ts,.js}'],
  synchronize: true,
  useNewUrlParser: true,
  useUnifiedTopology: true,
  database: configService.getOrThrow<string>('MONGODB_DATABASE'),
});
