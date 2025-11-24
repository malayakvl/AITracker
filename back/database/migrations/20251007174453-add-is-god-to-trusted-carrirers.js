'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('trusted_carriers', 'is_god', {
      type: Sequelize.BOOLEAN,
      defaultValue: false,
      after: 'company_name',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('trusted_carriers', 'is_god');
  },
};
