import { FastifyRequest, RouteGenericInterface } from 'fastify';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import teamLeadDispatcherDao from '../dao/teamLeadDispatcher.dao';

export async function checkTeamLeadHook<T extends RouteGenericInterface = RouteGenericInterface>(request: FastifyRequest<T>) {
  if (request.user.roles.includes(ROLES_PERMISSIONS.DISPATCHER)) {
    request.user.dispatchers = await teamLeadDispatcherDao.getDispatcherIdsOfTeamLead(request.user.id);
  }
}
