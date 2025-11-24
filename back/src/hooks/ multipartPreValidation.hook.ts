import { FastifyRequest } from 'fastify';
import { UploadedFileType } from '../shared/global.interface';

export async function multipartPreValidationHook(req: FastifyRequest) {
  if (!req.isMultipart()) return;

  const parts = req.parts();

  const files: UploadedFileType[] = [];
  const fields: Record<string, any> = {};

  for await (const part of parts) {
    if (part.type === 'file') {
      const buffer = await part.toBuffer();
      files.push({
        fieldname: part.fieldname,
        filename: part.filename,
        mimetype: part.mimetype,
        buffer,
      });
    } else {
      const fieldname = part.fieldname;

      const arrayMatch = fieldname.match(/^(.+)\[(\d+)\]$/);
      if (arrayMatch) {
        const key = arrayMatch[1];
        const index = parseInt(arrayMatch[2], 10);

        if (!fields[key]) {
          fields[key] = [];
        }
        fields[key][index] = part.value;
      } else {
        fields[fieldname] = part.value;
      }
    }
  }

  req.body = fields;
  req.customFiles = files;
}
