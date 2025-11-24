export interface ITokens {
  refreshToken: string;
  accessToken: string;
}

export interface IConfirmEmail {
  email: string;
  code: string;
}

export interface IResetPassword {
  email: string;
}

export interface IResetCode extends IConfirmEmail {}
