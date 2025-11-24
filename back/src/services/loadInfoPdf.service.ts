import path from 'path';

import PdfPrinter from 'pdfmake';
import { Transaction } from 'sequelize';
import loadDao from '../dao/load.dao';
import Load from '../models/load.model';
import { DB } from '../storages/db.storage';
import s3Utils from '../utils/s3.utils';
import loadFileDao from '../dao/loadFile.dao';
import { LOAD_FILE_TYPES } from '../constant/loadFileTypes.const';
import { Content, ContentText, TDocumentDefinitions } from 'pdfmake/interfaces';

interface FileData {
  filename: string;
  mimetype: string;
  buffer: Buffer;
}

class LoadInfoPdfService {
  private printer: InstanceType<typeof PdfPrinter>;
  private docDefinition: TDocumentDefinitions;
  private file?: FileData;

  constructor() {
    const fontDescriptors = {
      Calibri: {
        normal: path.resolve(__dirname, '../fonts/Calibri-Regular.ttf'),
        bold: path.resolve(__dirname, '../fonts/Calibri-Bold.ttf'),
        italics: path.resolve(__dirname, '../fonts/Calibri-Italic.ttf'),
        bolditalics: path.resolve(__dirname, '../fonts/Calibri-Bold-Italic.ttf'),
      },
    };
    this.docDefinition = {
      pageOrientation: 'landscape',
      content: [],
      styles: {
        header: { bold: true, fontSize: 16, margin: [0, 14] },
        text: { fontSize: 12, margin: [0, 6] },
      },
      defaultStyle: { font: 'Calibri' },
    };
    this.printer = new PdfPrinter(fontDescriptors);
  }

  private generateShipperInfo(load: Load): void {
    const s = this.docDefinition.styles!;
    (this.docDefinition.content as Content[]).push(
      { text: 'Shipper information', ...(s.header as object) } as ContentText,
      {
        text: `Company name: ${load.trustedCarrie?.companyName || load.dispatcher?.company.name || ''}`,
        ...(s.text as object),
      } as ContentText,
      { text: `Email: ${load.trustedCarrie?.email || load.dispatcher?.email || ''}`, ...(s.text as object) } as ContentText,
      { text: `Phone: ${load.trustedCarrie?.phone || load.dispatcher?.phone || ''}`, ...(s.text as object) } as ContentText,
    );
  }

  private generateCarrierInfo(load: Load): void {
    const s = this.docDefinition.styles!;
    (this.docDefinition.content as Content[]).push(
      { text: 'Carrier information', ...(s.header as object) } as ContentText,
      { text: `Company name: ${load.broker?.company?.name ?? ''}`, ...(s.text as object) } as ContentText,
      { text: `Email: ${load.broker?.email ?? ''}`, ...(s.text as object) } as ContentText,
      { text: `Phone: ${load.broker?.phone ?? ''}`, ...(s.text as object) } as ContentText,
      { text: `MC#: ${load.broker?.company?.mcNumber ?? ''}`, ...(s.text as object) } as ContentText,
    );
  }

  private generateLoadInfo(load: Load): void {
    const s = this.docDefinition.styles!;
    (this.docDefinition.content as Content[]).push(
      { text: 'Load information', ...(s.header as object) } as ContentText,
      { text: `Agreed Price: ${load.rate ?? ''}`, ...(s.text as object) } as ContentText,
      { text: `Distance: ${load.mileage ?? ''}`, ...(s.text as object) } as ContentText,
      { text: `Pick up: ${load.pickUpLocation ?? ''}`, ...(s.text as object) } as ContentText,
      { text: `Drop off: ${load.deliveryLocation ?? ''}`, ...(s.text as object) } as ContentText,
      { text: `Commodity: ${load.commodity ?? ''}`, ...(s.text as object) } as ContentText,
      { text: `Weight: ${load.weight ?? ''}`, ...(s.text as object) } as ContentText,
      { text: `Notes: ${load.notes ?? ''}`, ...(s.text as object) } as ContentText,
    );
  }

  async createPdf(id: number, transaction?: Transaction): Promise<void> {
    const trx: Transaction = transaction || (await DB.transaction());
    try {
      const load = await loadDao.findOneForPdf(id, trx);
      if (!load) return;

      this.generateShipperInfo(load);
      this.generateCarrierInfo(load);
      this.generateLoadInfo(load);

      const pdfDoc = this.printer.createPdfKitDocument(this.docDefinition);
      const chunks: Uint8Array[] = [];

      pdfDoc.on('data', (chunk: Uint8Array) => {
        chunks.push(chunk);
      });

      pdfDoc.on('end', async () => {
        const buffer = Buffer.concat(chunks);

        this.file = {
          filename: load.loadId + '.pdf',
          mimetype: 'application/pdf',
          buffer,
        };

        const filePath = await s3Utils.uploadFile(this.file, `loads/${id}`);

        await loadFileDao.create(
          {
            loadId: id,
            path: filePath,
            createdById: load.brokerId,
            fileType: LOAD_FILE_TYPES.loadInfo,
          },
          trx,
        );

        await trx.commit();
      });

      pdfDoc.end();
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }
}

export default LoadInfoPdfService;
