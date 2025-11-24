'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('load_comments', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      load_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'loads',
          key: 'id',
        },
      },
      trusted_carrier_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'trusted_carriers',
          key: 'id',
        },
      },
      comment: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      deleted_at: {
        type: Sequelize.DataTypes.DATE,
      },
    });

    await queryInterface.addIndex('load_comments', ['created_at']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('load_comments');
  },
};
