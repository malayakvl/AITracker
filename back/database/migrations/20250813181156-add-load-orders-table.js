'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('load_orders', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      driver_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
      },
      company_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'companies', key: 'id' },
      },
      dispatcher_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
      },
      load_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'loads', key: 'id' },
      },
      broker_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
      },
      cost: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },
      comment: {
        type: Sequelize.TEXT('long'),
        allowNull: false,
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      deleted_at: {
        allowNull: true,
        type: Sequelize.DATE,
      },
    });

    await queryInterface.addIndex('load_orders', ['driver_id', 'dispatcher_id', 'load_id', 'broker_id', 'company_id'], {
      unique: true,
      name: 'uniq_load_orders',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('load_orders');
  },
};
