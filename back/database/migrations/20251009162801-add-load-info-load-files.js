'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('load_files', 'file_type', {
      type: Sequelize.ENUM('load_info', 'rate_confirmation'),
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('load_files', 'file_type', {
      type: Sequelize.ENUM('rate_confirmation'),
      allowNull: false,
    });
  },
};
