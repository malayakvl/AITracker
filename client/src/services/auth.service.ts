import { $api, $authApi } from "@lib/axios";
import type {
  ICodeResend,
  IConfirmEmail,
  IGetCurrentUserResponse,
  ILoginBody,
  ILoginResponse,
  ILogoutResponse,
  INewPassword,
  IRefreshResponse,
  IRegistrationBody,
  IRegistrationResponse,
  IResetPassword,
} from "@/services/auth.service.interfaces.ts";

class AuthService {
  async login(data: ILoginBody): Promise<ILoginResponse> {
    const response = await $api.post<ILoginResponse>("/auth/login", data, {
      withCredentials: true,
    });
    return response.data;
  }

  async refresh(): Promise<IRefreshResponse> {
    const response = await $api.post<ILoginResponse>(
      "/auth/refresh",
      {},
      {
        withCredentials: true,
      },
    );
    return response.data;
  }

  async logout(): Promise<ILogoutResponse> {
    const response = await $api.post(
      "/auth/logout",
      {},
      {
        withCredentials: true,
      },
    );
    return response.data;
  }

  async registration(data: IRegistrationBody): Promise<IRegistrationResponse> {
    const response = await $api.post("/auth/registration", data);
    return response.data;
  }

  async confirmEmail(data: IConfirmEmail): Promise<{ success: boolean }> {
    const res = await $api.post("auth/confirm-email", data);
    return res.data;
  }

  async requestPasswordReset(
    data: IResetPassword,
  ): Promise<{ success: boolean }> {
    const res = await $api.post("auth/forgot", data);
    return res.data;
  }

  async resetPassword(data: INewPassword): Promise<{ success: boolean }> {
    const res = await $api.post("auth/new-password", data);
    return res.data;
  }

  async codeResend(data: ICodeResend): Promise<{ success: boolean }> {
    const res = await $api.post("auth/code-resend", data);
    return res.data;
  }

  async getCurrentUser(): Promise<IGetCurrentUserResponse> {
    const response = await $authApi.get<IGetCurrentUserResponse>(
      "/users/current-user",
    );
    return response.data;
  }
}

export default new AuthService();
