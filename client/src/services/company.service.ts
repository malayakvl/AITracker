import { $authApi } from "@lib/axios";
import { BaseService } from "@/services/abstract/base.service.ts";
import type {
  ICompany,
  ICompanyCreate,
} from "@/services/company.service.interfaces.ts";

class UserService extends BaseService<ICompany, ICompanyCreate> {
  constructor() {
    super($authApi, "/companies");
  }
}
export default new UserService();
