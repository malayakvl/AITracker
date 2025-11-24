// import { Transaction, Op, WhereOptions } from 'sequelize';
// import { Request, Response } from './crud.service.interfaces';
// import { DB } from '../../storages/db.storage';
// import { ModelCtor } from 'sequelize-typescript';
// import { AuditableModel } from '../../models/abstract/auditable.model';
// import { IAuditableModel } from '../../models/abstract/auditable.model.interfaces';
// import { IReqUser } from '../../shared/global.interface';
//
// export abstract class CrudService<
//   TModel extends AuditableModel<IAuditableModel>,
//   ITModel extends IAuditableModel,
//   TCreateType extends {} = {},
//   TUpdateType extends {} = {},
// > {
//   protected readonly model: ModelCtor<TModel>;
//
//   protected constructor(model: ModelCtor<TModel>) {
//     this.model = model;
//   }
//
//   abstract create(_data: Request.Create<TCreateType>, _trx?: Transaction): Promise<ITModel>;
//
//   abstract update(_data: Request.Update<TUpdateType>, _trx?: Transaction): Promise<ITModel>;
//
//   getOneById = async (id: number, _user?: IReqUser): Promise<TModel | null> => {
//     return this.model.scope(['defaultScope', 'one']).findOne({
//       where: { id } as WhereOptions<TModel>,
//     });
//   };
//
//   getAll = async ({ page, rowsPerPage, sortBy, sortType }: Request.Query, _user?: IReqUser): Promise<Response.RowsAndCount<TModel>> => {
//     return this.model.scope(['defaultScope', 'all']).findAndCountAll({
//       where: {} as WhereOptions<TModel>,
//       offset: (+page - 1) * +rowsPerPage,
//       limit: +rowsPerPage,
//       order: [[sortBy, sortType]],
//       col: `${this.model.name}.id`,
//       distinct: true,
//     });
//   };
//
//   delete = async (ids: number[], _user?: IReqUser): Promise<number> => {
//     const transaction = await DB.transaction();
//     try {
//       const count = await this.model.destroy({
//         where: { id: { [Op.in]: ids } } as WhereOptions<TModel>,
//         transaction,
//       });
//
//       await transaction.commit();
//       return count;
//     } catch (err) {
//       await transaction.rollback();
//       throw err;
//     }
//   };
//
//   protected setAssociations = async (instance: any, data: any, transaction: Transaction): Promise<void> => {
//     for (const association of []) {
//       if (association in this.model.associations && association in data) {
//         await instance.$set(association, data[association], { transaction });
//       }
//     }
//   };
// }
//
// export default CrudService;
