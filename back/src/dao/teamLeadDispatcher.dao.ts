import { Transaction, WhereOptions } from 'sequelize';
import TeamLeadDispatcher from '../models/teamLeadDispatcher.model';
import { ITeamLeadDispatcher, ITeamLeadDispatcherCreationalAttributes } from '../models/teamLeadDispatcher.model.interfaces';

class TeamLeadDispatcherDao {
  async getDispatcherIdsOfTeamLead(teamLeadId: number, transaction?: Transaction): Promise<number[]> {
    const dispatchers = await TeamLeadDispatcher.findAll({
      where: { teamLeadDispatcherId: teamLeadId },
      ...(transaction && { transaction }),
    });
    return dispatchers.map((dispatcher) => dispatcher.dispatcherId);
  }

  async deleteDispatchersOfTeamLeadByWhere(where: WhereOptions<ITeamLeadDispatcher>, transaction?: Transaction): Promise<number> {
    return TeamLeadDispatcher.destroy({
      where,
      ...(transaction && { transaction }),
    });
  }

  async bulkCreateDispatchersOfTeamLead(
    data: ITeamLeadDispatcherCreationalAttributes[],
    transaction?: Transaction,
  ): Promise<TeamLeadDispatcher[]> {
    return TeamLeadDispatcher.bulkCreate(data, { ...(transaction && { transaction }) });
  }
}

export default new TeamLeadDispatcherDao();
