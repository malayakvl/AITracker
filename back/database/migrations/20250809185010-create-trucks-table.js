'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('trucks', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      driver_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'users', key: 'id' },
      },
      truck_number: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      truck_vin: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      trailer_number: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      trailer_vin: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      year_of_issue: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      make: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      model: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      weight: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      truck_type: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      trailer_length: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      equipment: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
      },
      deleted_at: {
        type: Sequelize.DataTypes.DATE,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('trucks');
  },
};
