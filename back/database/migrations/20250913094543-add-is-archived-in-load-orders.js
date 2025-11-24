'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('load_orders', 'is_archived', {
      type: Sequelize.BOOLEAN,
      defaultValue: false,
      after: 'comment',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('load_orders', 'is_archived');
  },
};
