import { $authApi } from "@lib/axios";
import type { IGetCurrentUserResponse } from "@/services/auth.service.interfaces.ts";
import type {
  ICurrentUserUpdateBody,
  IUser,
  IUserCreate,
} from "@/services/user.service.interfaces.ts";
import { BaseService } from "@/services/abstract/base.service.ts";

class UserService extends BaseService<IUser, IUserCreate> {
  constructor() {
    super($authApi, "/users");
  }

  async updateCurrentUser(
    data: ICurrentUserUpdateBody,
  ): Promise<IGetCurrentUserResponse> {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value instanceof File) {
        formData.append(key, value);
      } else if (value !== undefined && value !== null) {
        formData.append(key, value as string);
      }
    });
    const response = await $authApi.put<IGetCurrentUserResponse>(
      "/users/current-user",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      },
    );
    return response.data;
  }

  async getDriversAvailable(params?: Record<string, any>): Promise<IUser[]> {
    const response = await $authApi.get<IUser[]>("/users/drivers/available", {
      params,
    });
    return response.data;
  }

  async getList(
    params?: Record<string, any>,
  ): Promise<Pick<IUser, "id" | "firstName" | "lastName">[]> {
    const response = await $authApi.get<
      Pick<IUser, "id" | "firstName" | "lastName">[]
    >("/users/list", {
      params,
    });
    return response.data;
  }
}
export default new UserService();
