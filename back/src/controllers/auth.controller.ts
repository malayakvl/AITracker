import { FastifyReply, FastifyRequest } from 'fastify';
import authService from '../services/auth.service';
import userService from '../services/user.service';
import { LoginDtoType, RegistrationDtoType, ResetPasswordDtoType } from '../schemas/dto/auth';
import config from 'config';
import ms, { StringValue } from 'ms';
import { IConfirmEmail, IResetCode, IResetPassword } from '../services/auth.service.interfaces';

const refreshExpiresIn = config.get<StringValue>('tokens.refreshToken.expiresIn');

class AuthController {
  async registration(req: FastifyRequest<{ Body: RegistrationDtoType }>, reply: FastifyReply) {
    const body = req.body;
    const user = await userService.create({ data: body });
    reply.send({ status: user ? 'SUCCESS' : 'ERROR' });
  }

  async login(req: FastifyRequest<{ Body: LoginDtoType }>, reply: FastifyReply) {
    const body = req.body;
    const { jwt } = req.server;
    const { refreshToken, accessToken } = await authService.login(body, jwt);
    reply.setCookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      path: '/',
      maxAge: ms(refreshExpiresIn),
    });
    return reply.send({ accessToken });
  }

  async confirmEmail(req: FastifyRequest, reply: FastifyReply) {
    const data = req.body as IConfirmEmail;
    await authService.confirmEmail(data);
    return reply.send({ success: true });
  }

  async forgotPassword(req: FastifyRequest<{ Body: IResetPassword }>, reply: FastifyReply) {
    const data = req.body as IResetPassword;
    await authService.requestPasswordReset(data);
    return reply.send({ success: true });
  }

  async codeResend(req: FastifyRequest<{ Body: IResetCode }>, reply: FastifyReply) {
    const data = req.body as IResetCode;
    await authService.codeResend(data);
    return reply.send({ success: true });
  }

  async resetPassword(req: FastifyRequest<{ Body: ResetPasswordDtoType }>, reply: FastifyReply) {
    const { token, newPassword } = req.body;
    const result = await authService.resetPassword({ token, newPassword });
    reply.send(result);
  }

  async refresh(req: FastifyRequest, reply: FastifyReply) {
    try {
      const refToken = req.cookies.refreshToken;
      const { jwt } = req.server;
      if (!refToken) {
        return reply.status(401).send({ message: 'No refresh token provided' });
      }
      const { accessToken, refreshToken } = await authService.refresh(refToken, jwt);
      reply.setCookie('refreshToken', refreshToken, {
        httpOnly: true,
        sameSite: 'strict',
        path: '/',
        maxAge: ms(refreshExpiresIn),
      });
      return reply.send({ accessToken });
    } catch (e: any) {
      return reply.status(403).send({ message: e.message });
    }
  }

  async logout(_req: FastifyRequest<{ Body: { refreshToken: string } }>, reply: FastifyReply) {
    reply.setCookie('refreshToken', '', {
      httpOnly: true,
      sameSite: 'strict',
      path: '/',
      maxAge: 0,
    });
    return reply.send({ success: true });
  }
}

export default new AuthController();
