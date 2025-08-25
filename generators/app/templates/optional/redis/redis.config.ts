export interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  tls?: boolean;
  isCluster?: boolean;
}
