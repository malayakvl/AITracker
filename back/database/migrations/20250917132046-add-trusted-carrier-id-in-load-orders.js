'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('load_orders', 'trusted_carrier_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: { model: 'trusted_carriers', key: 'id' },
    });
    await queryInterface.changeColumn('load_orders', 'driver_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });
    await queryInterface.changeColumn('load_orders', 'company_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });
    await queryInterface.changeColumn('load_orders', 'dispatcher_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('load_orders', 'trusted_carrier_id');
  },
};
