export interface ICrudSerializer<TModel extends {} = {}, TRawModel extends {} = {}> {
  serializeOne(_model: TModel | null): Promise<TRawModel | null>;
  serializeAll(_model: TModel[]): Promise<TRawModel[]>;
}
