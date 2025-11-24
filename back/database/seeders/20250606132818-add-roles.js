'use strict';

/** @type {import('sequelize-cli').Migration} */
const rolesPermission = [{ name: 'admin' }, { name: 'dispatcher' }, { name: 'driver' }, { name: 'broker' }];

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('roles', rolesPermission, {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('roles', null, {});
  },
};
