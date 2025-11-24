import { FastifyInstance } from 'fastify';
import authController from '../controllers/auth.controller';
import { schemas } from '../schemas/endpoints';

export default function authRoutes(fastify: FastifyInstance) {
  fastify.post('/registration', authController.registration);
  fastify.post('/login', { schema: schemas.auth.login }, authController.login);
  fastify.post('/confirm-email', authController.confirmEmail);
  fastify.post('/refresh', authController.refresh);
  fastify.post('/logout', authController.logout);
  fastify.post('/new-password', { schema: schemas.auth.resetPassword }, authController.resetPassword);
  fastify.post('/forgot', authController.forgotPassword);
  fastify.post('/code-resend', authController.codeResend);
}
