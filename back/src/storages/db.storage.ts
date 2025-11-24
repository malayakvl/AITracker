import { Sequelize } from 'sequelize-typescript';
import path from 'path';
import config from 'config';
import logger from '../utils/logger.util';
import * as fs from 'node:fs';

const modelsPath = path.join(__dirname, '..', 'models');

const modelFiles = fs
  .readdirSync(modelsPath)
  .filter((file) => file.endsWith('.model.ts') || file.endsWith('.model.js'))
  .map((file) => path.join(modelsPath, file));

const models = modelFiles.map((file) => require(file).default);

export const DB = new Sequelize({
  dialect: 'mysql',
  dialectOptions: {
    charset: 'utf8mb4',
  },
  define: {
    underscored: true,
  },
  host: config.get('db.host'),
  username: config.get('db.username'),
  password: config.get('db.password'),
  database: config.get('db.database'),
  logging: false,
  models,
});

export const connectionToDB = async () => {
  try {
    await DB.authenticate();
  } catch (error) {
    logger.error(error);
    process.exit(1);
  }
};
