import { loginEndpoint } from './login.endpoint';
import { registrationEndpoint } from './registartion.endpoint';
import { refreshEndpoint } from './refresh.endpoint';
import { FastifySchema } from 'fastify';
import { resetPasswordEndpoint } from './resetPassword.endpoint';

export const AuthTagDescription = {
  name: 'Authorization',
  description: 'Операции, связанные с аутентификацией: вход, регистрация, подтверждение email и т.п.',
};

const authMain: FastifySchema = {
  tags: ['Authorization'],
};

export const authSchemas = {
  login: {
    ...authMain,
    ...loginEndpoint,
  },
  registration: {
    ...authMain,
    ...registrationEndpoint,
  },
  refresh: {
    ...authMain,
    ...refreshEndpoint,
  },
  resetPassword: {
    ...authMain,
    ...resetPasswordEndpoint,
  },
} as const;
