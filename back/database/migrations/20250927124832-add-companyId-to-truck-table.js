'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('trucks', 'company_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
      after: 'driver_id',
      references: {
        model: 'companies',
        key: 'id',
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('trucks', 'company_id');
  },
};
