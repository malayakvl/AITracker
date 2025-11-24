import { FastifyRequest } from 'fastify';
import { IReqUser } from '../shared/global.interface';
import { Unauthorized } from 'http-errors';

export async function authHook(request: FastifyRequest) {
  await request.jwtVerify();
  if (!request.user as unknown as IReqUser) {
    throw new Unauthorized();
  }
}
