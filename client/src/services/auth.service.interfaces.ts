import type { LoginFormData } from "@components/forms/LoginForm.tsx";
import type { RegistrationFormData } from "@components/forms/RegistrationForm.tsx";
import type { ICompany } from "@/services/company.service.interfaces.ts";

export interface ILoginResponse {
  accessToken: string;
}

export type IRefreshResponse = ILoginResponse;

export interface ILogoutResponse {
  success: boolean;
}

export interface IRegistrationResponse {
  success: boolean;
}

export interface ICurrentUser {
  id: number;
  firstName: string;
  lastName: string;
  avatar: string;
  email: string;
  company: Pick<ICompany, "id" | "name">;
  mcNumber: string;
  phone: string;
  roles: string[];
}

export interface IGetCurrentUserResponse extends Omit<ICurrentUser, "roles"> {
  roles: { id: number; name: string }[];
}

export interface IConfirmEmail {
  email: string;
  code: string;
}

export interface IResetPassword {
  email: string;
}

export interface INewPassword {
  token: string;
  newPassword: string;
}

export interface ICodeResend {
  email: string;
}

export type ILoginBody = LoginFormData;
export type IRegistrationBody = RegistrationFormData;
