import { IReqUser, UploadedFileType } from '../../shared/global.interface';
import { QuerySchema } from '../../schemas/base/base.schema';

export namespace Request {
  export interface Query extends QuerySchema {}

  export interface Create<TModel extends {}> {
    data: TModel;
    user?: IReqUser;
    files?: UploadedFileType[];
  }

  export interface Update<TModel extends {}> {
    id: number;
    data: Partial<TModel>;
    user?: IReqUser;
    files?: UploadedFileType[];
  }

  export interface BulkUpsert<TModel extends {}> {
    data: TModel[];
    managerId: number;
  }
}

export namespace Response {
  export interface RowsAndCount<TModel extends {}> {
    rows: TModel[];
    count: number;
  }
}

export interface ICrudService<TCreateType extends {} = {}, TUpdateType extends {} = {}, TModel extends {} = {}> {
  create(_data: Request.Create<TCreateType>): Promise<TModel | null>;
  update(_data: Request.Update<TUpdateType>): Promise<TModel | null>;
  getOneById(_id: number, _user?: IReqUser): Promise<TModel | null>;
  delete(_id: number, _user: IReqUser): Promise<number>;
  getAll(_query: Request.Query, _user: IReqUser): Promise<Response.RowsAndCount<TModel>>;
}
