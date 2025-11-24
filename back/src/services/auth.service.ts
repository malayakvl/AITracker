import bcrypt from 'bcrypt';
import config from 'config';
import { BadRequest, Forbidden } from 'http-errors';
import { IReqUser } from '../shared/global.interface';
import Role from '../models/role.model';
import userDao from '../dao/user.dao';
import { ERRORS } from '../constant/errors.const';
import { JWT } from '@fastify/jwt';
import { IConfirmEmail, IResetCode, IResetPassword, ITokens } from './auth.service.interfaces';
import { LoginDtoType, ResetPasswordDtoType } from '../schemas/dto/auth';
import { DB } from '../storages/db.storage';
import userAuthCodesDao from '../dao/userAuthCodes.dao';
import userResetPasswordsDao from '../dao/userResetPasswords.dao';
import companyDao from '../dao/company.dao';
import crypto from 'crypto';
import ms from 'ms';
import { DateTime } from 'luxon';
import emailUtil from '../utils/email.util';
import verificationCodeUtil from '../utils/generateVerificationCode.util';

const JWT_ACCESS_EXPIRES_IN = config.get<string>('tokens.accessToken.expiresIn');
const JWT_REFRESH_EXPIRES_IN = config.get<string>('tokens.refreshToken.expiresIn');
const RESET_PASSWORD_TTL: number = parseInt(ms(config.get('auth.resetPasswordTTL')), 10) / 1000;
const CONFIRM_EMAIL_TTL: number = parseInt(ms(config.get('auth.confirmEmailTTL')), 10) / 1000;

class AuthService {
  private generateResetPasswordTtl = () => {
    const expiresAt = DateTime.now().plus({ seconds: RESET_PASSWORD_TTL }).toJSDate();
    const token = crypto.randomBytes(32).toString('hex');
    return { token, expiresAt };
  };

  async generateTokens(user: IReqUser, jwt: JWT): Promise<ITokens> {
    const accessToken = jwt.sign(user, { expiresIn: JWT_ACCESS_EXPIRES_IN });
    const refreshToken = jwt.sign(user, { expiresIn: JWT_REFRESH_EXPIRES_IN });
    return { accessToken, refreshToken };
  }

  async login(data: LoginDtoType, jwt: JWT): Promise<ITokens> {
    const candidate = await userDao.findOneByEmail(data.email);

    if (!candidate) throw new BadRequest(ERRORS.ERROR_WRONG_EMAIL_OR_PASSWORD);
    if (!candidate.isConfirmedEmail) throw new BadRequest(ERRORS.ERROR_EMAIL_NOT_CONFIRMED);
    if (!candidate.isActive) throw new BadRequest(ERRORS.BLOCK);

    const company = await companyDao.findOneByWhere({ id: candidate.companyId });
    if (company?.isBlock) throw new BadRequest(ERRORS.BLOCK);

    const isPasswordMatch = await bcrypt.compare(data.password, candidate.password);

    if (!isPasswordMatch) throw new BadRequest(ERRORS.ERROR_WRONG_EMAIL_OR_PASSWORD);

    const userPayload: IReqUser = {
      id: candidate.id,
      email: candidate.email,
      roles: candidate.roles.map((r: Role) => r.name),
      companyId: candidate.companyId,
    };

    return this.generateTokens(userPayload, jwt);
  }

  async refresh(refreshToken: string, jwt: JWT): Promise<ITokens> {
    try {
      const decoded: IReqUser = jwt.verify(refreshToken);
      return this.generateTokens(decoded, jwt);
    } catch {
      throw new Forbidden('Invalid refresh token');
    }
  }

  async confirmEmail(data: IConfirmEmail): Promise<void> {
    const trx = await DB.transaction();
    try {
      const candidate = await userDao.findOneByEmail(data.email, trx);
      if (!candidate) throw new BadRequest(ERRORS.ERROR_USER_ALREADY_REGISTERED);

      const userAuthCode = await userAuthCodesDao.findByUserId(candidate.id, trx);

      if (userAuthCode?.code !== data.code) throw new BadRequest();

      if (userAuthCode.expiresAt < new Date()) throw new BadRequest();

      await userDao.update({ isConfirmedEmail: true }, candidate.id, trx);

      await trx.commit();
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async requestPasswordReset(data: IResetPassword): Promise<{ success: boolean }> {
    const user = await userDao.findOneByEmail(data.email);
    if (!user) throw new BadRequest(ERRORS.ERROR_USER_NOT_FOUND);

    const { expiresAt, token } = this.generateResetPasswordTtl();
    await userResetPasswordsDao.create({
      userId: user.id,
      token,
      expiresAt,
    });
    emailUtil.sendResetPassword(user.email, token).catch((error) => {
      throw new Error(error.message);
    });

    return { success: true };
  }

  async resetPassword(data: ResetPasswordDtoType): Promise<{ success: boolean }> {
    const trx = await DB.transaction();
    try {
      const resetToken = await userResetPasswordsDao.findByToken(data.token);
      if (!resetToken || resetToken.expiresAt < new Date()) throw new BadRequest(ERRORS.TOKEN_INVALID_EXPIRED);

      const user = await userDao.findOneById(resetToken.userId);
      if (!user) throw new BadRequest(ERRORS.ERROR_USER_NOT_FOUND);

      const hashedPassword = await bcrypt.hash(data.newPassword, 10);
      await userDao.update({ password: hashedPassword }, user.id, trx);

      await userResetPasswordsDao.delete({ id: resetToken.id }, trx);
      await trx.commit();

      return { success: true };
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async codeResend(data: IResetCode): Promise<{ success: boolean }> {
    const trx = await DB.transaction();
    try {
      const user = await userDao.findOneByEmail(data.email, trx);
      if (!user) throw new BadRequest(ERRORS.ERROR_USER_NOT_FOUND);

      const { expiresAt, code } = verificationCodeUtil.generate(CONFIRM_EMAIL_TTL);
      await userAuthCodesDao.update({ code, expiresAt }, user.id, trx);

      emailUtil.sendConfirmCode(user.email, code).catch((error) => {
        throw new Error(error.message);
      });

      await trx.commit();

      return { success: true };
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }
}

export default new AuthService();
