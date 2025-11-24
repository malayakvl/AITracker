'use strict';
const { DataType } = require('sequelize-typescript');

const LOAD_STATUSES = {
  AVAILABLE: 'available',
  PENDING_UNSEEN: 'pending_unseen',
  PENDING_SEEN: 'pending_seen',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  PENDING_PICK_UP: 'pending_pick_up',
  IN_TRANSIT: 'in_transit',
  PENDING_DROP_OFF: 'pending_drop_off',
  PENDING_PAPERWORK: 'pending_paperwork',
  COMPLETED: 'completed',
  PAPERWORK_FAILED: 'paperwork_failed',
  CANCELED: 'canceled',
  PAPERWORK_NOT_RECEIVED: 'paperwork_not_received',
  PAPERWORK_ENTERED: 'paperwork_entered',
  PAPERWORK_RECEIVED: 'paperwork_received',
  PAPERWORK_IN_PROCESS: 'paperwork_in_the_process_by_factoring',
  PAYMENT_WAITING_BROKER: 'payment_waiting_on_the_broker',
  PAYMENT_COMPLETE: 'payment_complete',
  CALL: 'please_call',
};

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('load_statuses_logs', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      status: {
        type: DataType.ENUM(...Object.values(LOAD_STATUSES)),
        allowNull: false,
      },
      load_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'loads',
          key: 'id',
        },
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
        allowNull: true,
        type: Sequelize.DATE,
      },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('load_statuses_logs');
  },
};
