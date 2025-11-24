import { Static, Type } from '@sinclair/typebox';
import { LOAD_STATUSES } from '../constant/statuses.const';

const LoadStatusLogsCreateSchema = Type.Object({
  status: Type.Enum(LOAD_STATUSES),
  loadId: Type.Number(),
});

export type LoadStatusLogsCreateType = Static<typeof LoadStatusLogsCreateSchema>;

export const loadStatusLogsSchema = {
  create: {
    tags: ['LoadStatusLogs'],
    body: LoadStatusLogsCreateSchema,
  },
};
