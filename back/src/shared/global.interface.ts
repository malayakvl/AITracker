import { ITrustedCarrier } from '../models/trustedCarrier.model.interfaces';

export interface IReqUser {
  id: number;
  email: string;
  roles: string[];
  companyId: number;
  dispatchers?: number[];
}

import { JWT } from '@fastify/jwt';

declare module 'fastify' {
  interface FastifyRequest {
    jwt: JWT;
    customFiles: UploadedFileType[];
    trustedCarrier: ITrustedCarrier;
  }
}

export type UploadedFileType = {
  fieldname: string;
  filename: string;
  mimetype: string;
  buffer: Buffer;
};

declare module '@fastify/jwt' {
  interface FastifyJWT {
    user: IReqUser;
  }
}
