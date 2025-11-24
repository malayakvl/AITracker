'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('loads', 'dispatcher_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
      after: 'id',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('loads', 'dispatcher_id');
  },
};
