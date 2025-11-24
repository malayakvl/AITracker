'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('load_orders', 'is_active', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      after: 'is_archived',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('load_orders', 'is_active');
  },
};
