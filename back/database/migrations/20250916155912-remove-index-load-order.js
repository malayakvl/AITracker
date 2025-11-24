'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.removeConstraint('load_orders', 'load_orders_ibfk_1');
    await queryInterface.removeConstraint('load_orders', 'load_orders_ibfk_2');
    await queryInterface.removeConstraint('load_orders', 'load_orders_ibfk_3');
    await queryInterface.removeConstraint('load_orders', 'load_orders_ibfk_4');
    await queryInterface.removeConstraint('load_orders', 'load_orders_ibfk_5');

    await queryInterface.removeIndex('load_orders', 'uniq_load_orders');

    await queryInterface.addConstraint('load_orders', {
      fields: ['driver_id'],
      type: 'foreign key',
      name: 'load_orders_ibfk_1',
      references: {
        table: 'users',
        field: 'id',
      },
    });

    await queryInterface.addConstraint('load_orders', {
      fields: ['company_id'],
      type: 'foreign key',
      name: 'load_orders_ibfk_2',
      references: {
        table: 'companies',
        field: 'id',
      },
    });

    await queryInterface.addConstraint('load_orders', {
      fields: ['dispatcher_id'],
      type: 'foreign key',
      name: 'load_orders_ibfk_3',
      references: {
        table: 'users',
        field: 'id',
      },
    });

    await queryInterface.addConstraint('load_orders', {
      fields: ['load_id'],
      type: 'foreign key',
      name: 'load_orders_ibfk_4',
      references: {
        table: 'loads',
        field: 'id',
      },
    });

    await queryInterface.addConstraint('load_orders', {
      fields: ['broker_id'],
      type: 'foreign key',
      name: 'load_orders_ibfk_5',
      references: {
        table: 'users',
        field: 'id',
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.addIndex('load_orders', ['driver_id', 'dispatcher_id', 'load_id', 'broker_id', 'company_id'], {
      unique: true,
      name: 'uniq_load_orders',
    });
  },
};
