const config = require('config');
const dbConfig = config.get('db');

module.exports = {
  development: {
    ...dbConfig,
    dialect: 'mysql',
    seederStorage: 'sequelize',
    seederStorageTableName: 'sequelize_data',
    migrationStorageTableName: 'sequelize_meta',
  },
  test: {
    ...dbConfig,
    dialect: 'mysql',
    seederStorage: 'sequelize',
    seederStorageTableName: 'sequelize_data',
    migrationStorageTableName: 'sequelize_meta',
  },
  production: {
    ...dbConfig,
    seederStorage: 'sequelize',
    seederStorageTableName: 'sequelize_data',
    migrationStorageTableName: 'sequelize_meta',
  },
};
