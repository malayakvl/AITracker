import { FastifyRequest, FastifyReply, DoneFuncWithErrOrRes, RouteGenericInterface } from 'fastify';
import { ERRORS } from '../constant/errors.const';
import { RolesTypeValue } from '../constant/roles.const';

export function roleMiddleware<T extends RouteGenericInterface = RouteGenericInterface>(allowedRoles: RolesTypeValue[]) {
  return (req: FastifyRequest<T>, reply: FastifyReply, done: DoneFuncWithErrOrRes) => {
    const userRoles: string[] = req.user?.roles || [];

    if (!allowedRoles.some((role) => userRoles.includes(role))) {
      reply.status(403).send({ error: ERRORS.INSUFFICIENT_PERMISSIONS });
      return;
    }

    done();
  };
}
