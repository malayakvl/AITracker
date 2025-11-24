'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'is_active', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      after: 'is_confirmed_email',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('users', 'is_active');
  },
};
