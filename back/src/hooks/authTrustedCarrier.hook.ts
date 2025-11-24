import { FastifyRequest } from 'fastify';
import { Unauthorized } from 'http-errors';
import trustedCarrierDao from '../dao/trustedCarrier.dao';

export async function authTrustedCarrierHook(request: FastifyRequest<{ Params: { trustedCarrierExternalId: string } }>) {
  const trustedCarrier = await trustedCarrierDao.findOneByWhere({ externalId: request.params.trustedCarrierExternalId });
  if (!trustedCarrier) {
    throw new Unauthorized();
  }
  request.trustedCarrier = trustedCarrier.get({ plain: true });
}
