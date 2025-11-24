import { createClient, RedisClientType } from 'redis';
import config from 'config';

export const redis: RedisClientType = createClient({
  url: config.get('redis.url'),
});

redis.on('error', (e) => {
  console.error(e);
});
