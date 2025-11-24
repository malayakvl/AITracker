'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('loads', 'trusted_carrier_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: { model: 'trusted_carriers', key: 'id' },
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('loads', 'trusted_carrier_id');
  },
};
