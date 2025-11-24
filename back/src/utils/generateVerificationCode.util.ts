import { DateTime } from 'luxon';

class VerificationCodeUtil {
  generate(seconds: number) {
    const expiresAt = DateTime.now().plus({ seconds }).toJSDate();
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    return { code, expiresAt };
  }
}

export default new VerificationCodeUtil();
