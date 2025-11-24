import pino from 'pino';
import path from 'node:path';

const isDev = process.env.NODE_ENV === 'development';
const level = process.env.LOG_LEVEL || 'info';
const destinationPath = process.env.LOG_FILE || path.resolve(process.cwd(), 'logs/app.log');

const transport = isDev
  ? pino.transport({ target: 'pino-pretty', options: { colorize: true } })
  : pino.transport({
      target: 'pino/file',
      options: { destination: destinationPath, mkdir: true, append: true },
    });

export default pino({ level }, transport);
