import nodemailer, { SentMessageInfo, Transporter } from 'nodemailer';
import config from 'config';
import path from 'path';
import { UploadedFileType } from '../shared/global.interface';
import logger from '../utils/logger.util';

const {
  from: FROM,
  ...SMTP_CONFIG
}: {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
  from: string | undefined;
} = config.get('smtp');

const WEB_CLIENT: {
  url: string;
} = config.get('webClient');

class EmailUtil {
  private transporter: Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport(SMTP_CONFIG);
  }

  async sendConfirmCode(to: string, code: string): Promise<void> {
    await this.transporter.sendMail({
      from: FROM,
      to,
      subject: 'Verification code',
      html: `
        <div>
        <h3 style="font-size: 20px">Your FleetCore TMS verification code: ${code}</h3>
        <p style="font-size: 16px">Fleetcore TMS</p>
        </div>
        `,
    });
  }

  async sendCredentials(to: string, password: string): Promise<void> {
    await this.transporter.sendMail({
      from: FROM,
      to,
      subject: 'Registered',
      html: `
        <div>
        <h3 style="font-size: 20px">Your was registered your credentionals: login: ${to} password: ${password}</h3>
        <p style="font-size: 16px">Fleetcore TMS</p>
        </div>
        `,
    });
  }

  async sendResetPassword(to: string, token: string): Promise<void> {
    const resetLink = WEB_CLIENT.url + '/' + path.join(`new-password?token=${token}`);

    try {
      await this.transporter.sendMail({
        from: FROM,
        to,
        subject: 'Reset password',
        html: `
        <div>
        <p style="font-size: 16px">You requested to reset your password. Click the link below to set a new password: <a href="${resetLink}">Reset Password</a>.</p>
        <p style="font-size: 16px">This link will expire in 24 hours.</p>
        <p style="font-size: 16px">Fleetcore TMS</p>
        </div>
        `,
      });
    } catch (e) {
      logger.error(e);
      throw new Error(`Error sending reset password link: ${e}`);
    }
  }

  async sendEmail(
    to: string,
    subject: string = 'Some subject',
    text: string = '',
    html: string = '',
    link: string = '',
  ): Promise<SentMessageInfo | null> {
    try {
      return this.transporter.sendMail({
        from: FROM,
        to,
        subject,
        text: text || `To confirm your email, follow this link: ${link}`,
        html:
          html ||
          `
        <div>
        <h3>Congratulations, you have successfully registered on our website!</h3>
        <p>To confirm your email, follow the link: <a href="${link}">${link}</a>.</p>
        <p>The email confirmation link is valid for 24 hours.</p>
        </div>
        `,
      });
    } catch (e) {
      logger.error(e);
      throw new Error(`Error sending reset password link: ${e}`);
    }
  }

  async sendPropositionEmail({
    to,
    generatedLoadId = '',
    brokerCompany = '',
    link = '',
    brokerName = '',
  }: {
    to: string;
    generatedLoadId: string;
    brokerCompany?: string;
    link: string;
    brokerName: string;
  }): Promise<SentMessageInfo | null> {
    try {
      const url = WEB_CLIENT.url + '/' + path.join('public', link);
      return this.transporter.sendMail({
        from: FROM,
        to,
        subject: `${brokerCompany} has requested a truckload quote – Shipment #${generatedLoadId}`,
        text: `${brokerCompany} has requested a truckload quote – Shipment #${generatedLoadId}`,
        html: `
        <div>
        <h3 style="font-size: 20px">Hello</h3>
        <p style="font-size: 16px">${brokerName} has requested a quote for Shipment #${generatedLoadId}.</p>
        <p style="font-size: 16px">Please click below to review details and submit your bid:</p>
        <p style="font-size: 16px">→ View Shipment Details: <a target="_blank" href="${url}">${url}</a></p>
        <p style="font-size: 16px">Best regards</p>
        <p style="font-size: 16px">Fleetcore TMS</p>
        </div>
        `,
      });
    } catch (e) {
      throw new Error(`Error sending reset password link: ${e}`);
    }
  }

  async sendOrderApprovedEmail({
    to,
    generatedLoadId = '',
    brokerCompany = '',
    link = '',
    brokerName = '',
    files,
  }: {
    to: string;
    generatedLoadId: string;
    brokerCompany?: string;
    link: string;
    brokerName: string;
    files?: UploadedFileType[];
  }): Promise<SentMessageInfo | null> {
    try {
      const url = WEB_CLIENT.url + '/' + path.join('public', link);
      return this.transporter.sendMail({
        from: FROM,
        to,
        subject: `${brokerCompany} has awarded you a truckload - Shipment #${generatedLoadId}`,
        text: `${brokerCompany} has awarded you a truckload - Shipment #${generatedLoadId}`,
        ...(files && {
          attachments: files.map((file) => ({
            filename: file.filename,
            mpt: file.mimetype,
            content: file.buffer,
          })),
        }),
        html: `
        <div>
        <h3 style="font-size: 20px">Hello</h3>
        <p style="font-size: 16px">Congratulations — ${brokerName} has awarded you Shipment #${generatedLoadId}.</p>
        <p style="font-size: 16px">Click below to confirm and view details:</p>
        <p style="font-size: 16px">→ View Shipment Details: <a target="_blank" href="${url}">${url}</a></p>
        <p style="font-size: 16px">Best regards</p>
        <p style="font-size: 16px">Fleetcore TMS</p>
        </div>
        `,
      });
    } catch (e) {
      throw new Error(`Error sending reset password link: ${e}`);
    }
  }

  async sendOrderLostTrustedCarriersEmail({
    to,
    generatedLoadId = '',
    brokerCompany = '',
    link = '',
    brokerName = '',
    files,
  }: {
    to: string;
    generatedLoadId: string;
    brokerCompany?: string;
    link: string;
    brokerName: string;
    files?: UploadedFileType[];
  }): Promise<SentMessageInfo | null> {
    try {
      const url = WEB_CLIENT.url + '/' + path.join('public', link);
      return this.transporter.sendMail({
        from: FROM,
        to,
        subject: `${brokerCompany} has awarded this truckload to another provider - Shipment #${generatedLoadId}`,
        text: `${brokerCompany} has awarded this truckload to another provider - Shipment #${generatedLoadId}`,
        ...(files && {
          attachments: files.map((file) => ({
            filename: file.filename,
            mpt: file.mimetype,
            content: file.buffer,
          })),
        }),
        html: `
        <div>
        <h3 style="font-size: 20px">Hello</h3>
        <p style="font-size: 16px">Thank you for quoting. ${brokerName} has awarded Shipment #${generatedLoadId} to another provider. .</p>
        <p style="font-size: 16px">You can view your loads history here:</p>
        <p style="font-size: 16px">→ View loads history: <a target="_blank" href="${url}">${url}</a></p>
        <p style="font-size: 16px">Best regards</p>
        <p style="font-size: 16px">Fleetcore TMS</p>
        </div>
        `,
      });
    } catch (e) {
      throw new Error(`Error sending reset password link: ${e}`);
    }
  }
}

export default new EmailUtil();
