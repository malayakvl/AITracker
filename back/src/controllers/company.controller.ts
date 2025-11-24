import CrudController from '../controllers/abstract/crud.controller';
import companyService from '../services/company.service';
import { UpdateCompanyDtoType } from 'src/schemas/company.schema';
import CompanySerializer from '../serializer/company.serializer';
import { FastifyReply, FastifyRequest } from 'fastify';
import { Request } from 'src/services/abstract/crud.service.interfaces';

class CompanyController extends CrudController<{}, UpdateCompanyDtoType> {
  serializer = CompanySerializer;
  constructor() {
    super(companyService);
  }

  count = async (req: FastifyRequest<{ Querystring: Request.Query }>, reply: FastifyReply): Promise<void> => {
    const query = req.query;
    const result = await companyService.countByRole(query);

    const roleCountResponse = CompanySerializer.countRoles(result);
    reply.send(roleCountResponse);
  };
}

export default new CompanyController();
