import Fastify, { FastifyInstance } from 'fastify';
import fastifyqs from 'fastify-qs';
import fastifyMultipart from '@fastify/multipart';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import swagger from '@fastify/swagger';
import swaggerUI from '@fastify/swagger-ui';
import logger from './utils/logger.util';
import { connectionToDB } from './storages/db.storage';
import { onResponse } from './hooks/onResponse.hook';
import { onError } from './hooks/onError.hook';
import { authHook } from './hooks/auth.hook';
import { TypeBoxTypeProvider } from '@fastify/type-provider-typebox';
import healthcheckRoute from './routes/healthcheck.router';
import authRoutes from './routes/auth.router';
import { loadPrivateRoutes, loadPublicRoutes } from './routes/load.router';
import userRoutes from './routes/user.router';
import { appEnv, appVersion } from './helpers/appHelper';
import config from 'config';
import fastifyCookie from '@fastify/cookie';
import { AuthTagDescription } from './schemas/endpoints/auth';
import { UsersTagDescription } from './schemas/endpoints/users';
import { multipartPreValidationHook } from './hooks/ multipartPreValidation.hook';
import { loadOrderPrivateRoutes, loadOrderPublicRoutes } from './routes/loadOrder.router';
import trustedCarrierRoutes from './routes/trustedCarrier.route';
import { authTrustedCarrierHook } from './hooks/authTrustedCarrier.hook';
import { loadStatusLogsPublicRoutes } from './routes/loadStatusLogs.router';
import { loadCommentsPublicRoutes } from './routes/loadComments.route';
import truckRoutes from './routes/truck.router';
import companyRoutes from './routes/company.route';

const WEB_CLIENT_URL = config.get<string>('webClient.url');
const TOKENS_SECRET = config.get<string>('tokens.secret');

const app = Fastify({ trustProxy: true });

app.register(swagger, {
  openapi: {
    info: {
      title: 'API Documentation',
      description: 'API Documentation',
      version: '1.0.0',
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    tags: [AuthTagDescription, UsersTagDescription],
    security: [{ bearerAuth: [] }],
  },
  hideUntagged: true,
});

app.register(swaggerUI, {
  routePrefix: '/api/docs',
  uiConfig: { layout: 'BaseLayout', defaultModelExpandDepth: 10 },
});

app.register(cors, {
  origin: WEB_CLIENT_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});

app.register(fastifyqs);

app.register(jwt, {
  secret: TOKENS_SECRET,
});

app.register(
  (instance: FastifyInstance) => {
    const appTyped = instance.withTypeProvider<TypeBoxTypeProvider>();

    appTyped.register(fastifyCookie, {
      secret: TOKENS_SECRET,
    });

    appTyped.addHook('onResponse', onResponse);
    appTyped.addHook('onError', onError);

    appTyped.register(healthcheckRoute);
    appTyped.register(authRoutes, { prefix: 'auth' });
  },
  { prefix: '/api' },
);

app.register(
  (instance: FastifyInstance) => {
    const appTyped = instance.withTypeProvider<TypeBoxTypeProvider>();

    appTyped.addHook('preHandler', authTrustedCarrierHook);
    appTyped.addHook('onResponse', onResponse);
    appTyped.addHook('onError', onError);

    appTyped.register(loadPublicRoutes, { prefix: ':trustedCarrierExternalId/loads' });
    appTyped.register(loadOrderPublicRoutes, { prefix: ':trustedCarrierExternalId/load-orders' });
    appTyped.register(loadStatusLogsPublicRoutes, { prefix: ':trustedCarrierExternalId/load-status-logs' });
    appTyped.register(loadCommentsPublicRoutes, { prefix: ':trustedCarrierExternalId/load-comments' });
  },
  { prefix: '/api/public' },
);

app.register(
  (instance: FastifyInstance) => {
    const appTyped = instance.withTypeProvider<TypeBoxTypeProvider>();

    appTyped.register(fastifyMultipart, {
      limits: {
        fileSize: 20 * 1024 * 1024,
      },
    });

    appTyped.addHook('preValidation', multipartPreValidationHook);
    appTyped.addHook('preHandler', authHook);
    appTyped.addHook('onResponse', onResponse);
    appTyped.addHook('onError', onError);

    appTyped.register(userRoutes, { prefix: 'users' });
    appTyped.register(loadPrivateRoutes, { prefix: 'loads' });
    appTyped.register(loadOrderPrivateRoutes, { prefix: 'load-orders' });
    appTyped.register(trustedCarrierRoutes, { prefix: 'trusted-carriers' });
    appTyped.register(truckRoutes, { prefix: 'trucks' });
    appTyped.register(companyRoutes, { prefix: 'companies' });
  },
  { prefix: '/api/private' },
);

const start = async () => {
  await connectionToDB();
  const address = await app.listen({
    host: '0.0.0.0',
    port: config.get<number>('port'),
  });
  return address;
};

start()
  .then((address) => logger.info(`⚡️[fastify][${appEnv}]: API v${appVersion} is running at ${address}`))
  .catch((error) => {
    logger.error(error);
    process.exit(1);
  });
