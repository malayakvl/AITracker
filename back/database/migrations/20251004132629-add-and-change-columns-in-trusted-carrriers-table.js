'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('trusted_carriers', 'company_name', {
      type: Sequelize.STRING(255),
      allowNull: false,
      after: 'phone',
    });
    await queryInterface.removeIndex('trusted_carriers', 'email');
    await queryInterface.removeIndex('trusted_carriers', 'phone');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('trusted_carriers', 'company_name');
  },
};
