import {
  GetObjectCommand,
  PutObjectCommand,
  DeleteObjectCommand, // ⬅️ добавляем
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import config from 'config';
import { InternalServerError } from 'http-errors';
import { Readable } from 'stream';

const REGION = config.get<string>('s3.region');
const BUCKET = config.get<string>('s3.bucket');
const ACCESS_KEY = config.get<string>('s3.accessKeyId');
const SECRET_ACCESS_KEY = config.get<string>('s3.secretAccessKey');

class S3Utils {
  private readonly s3: S3Client;

  constructor() {
    this.s3 = new S3Client({
      region: REGION,
      forcePathStyle: true,
      ...(ACCESS_KEY &&
        SECRET_ACCESS_KEY && {
          credentials: {
            accessKeyId: ACCESS_KEY,
            secretAccessKey: SECRET_ACCESS_KEY,
          },
        }),
    });
  }

  private encodeRFC3986URIComponent(str: string): string {
    return encodeURIComponent(str).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
  }

  private normalizedPath = (string: string) => {
    string = string.replace(/\/{2,}/g, '/');
    if (string.endsWith('/')) string = string.slice(0, -1);
    if (string.startsWith('/')) string = string.slice(1);

    return string;
  };

  async upload(path: string, file: any, name: string): Promise<void> {
    try {
      await this.s3.send(
        new PutObjectCommand({
          Bucket: BUCKET,
          Key: name,
          Body: file.buffer,
          ContentType: file.mimetype,
        }),
      );
    } catch (e: any) {
      throw InternalServerError(e.message);
    }
  }

  async uploadFile(file: any, path: string = '/') {
    const name = this.normalizedPath(`${path}/${this.encodeRFC3986URIComponent(file.filename)}`);
    await this.upload(path, file, name);

    return name;
  }

  async getFile(key: string): Promise<Readable> {
    const command = new GetObjectCommand({ Bucket: BUCKET, Key: key });
    const response = await this.s3.send(command);

    return response.Body as Readable;
  }

  async deleteFile(key: string): Promise<void> {
    try {
      await this.s3.send(
        new DeleteObjectCommand({
          Bucket: BUCKET,
          Key: key,
        }),
      );
    } catch (e: any) {
      throw InternalServerError(e.message);
    }
  }

  async getSignedUrl(key: string) {
    try {
      const data = { Bucket: BUCKET, Key: key };
      const command = new GetObjectCommand(data);

      return getSignedUrl(this.s3, command);
    } catch (e: any) {
      throw InternalServerError(e.message);
    }
  }
}

export default new S3Utils();
