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
    await queryInterface.createTable('loads', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      load_id: {
        type: Sequelize.STRING,
        unique: true,
      },
      status: {
        type: DataType.ENUM(...Object.values(LOAD_STATUSES)),
        allowNull: false,
      },
      rate: {
        type: Sequelize.FLOAT,
        defaultValue: 0,
      },
      mileage: {
        type: Sequelize.FLOAT,
        defaultValue: 0,
      },
      commodity: {
        type: Sequelize.TEXT,
        defaultValue: '',
      },
      weight: {
        type: Sequelize.FLOAT,
        defaultValue: 0,
      },
      height: {
        type: Sequelize.FLOAT,
        defaultValue: 0,
      },
      length: {
        type: Sequelize.FLOAT,
        defaultValue: 0,
      },
      pick_up_location: {
        type: Sequelize.STRING(1000),
        defaultValue: '',
      },
      pick_up_lat: {
        type: Sequelize.DECIMAL(10, 7),
        defaultValue: 0,
      },
      pick_up_lng: {
        type: Sequelize.DECIMAL(10, 7),
        defaultValue: 0,
      },
      pick_up_city: {
        type: Sequelize.STRING,
        defaultValue: '',
      },
      pick_up_political: {
        type: Sequelize.STRING,
        defaultValue: '',
      },
      pick_up_date: {
        type: Sequelize.DATE,
      },
      pick_up_appointment: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      pick_up_note: {
        type: Sequelize.TEXT,
      },
      delivery_location: {
        type: Sequelize.STRING(1000),
        defaultValue: '',
      },
      delivery_lat: {
        type: Sequelize.DECIMAL(10, 7),
        defaultValue: 0,
      },
      delivery_lng: {
        type: Sequelize.DECIMAL(10, 7),
        defaultValue: 0,
      },
      delivery_city: {
        type: Sequelize.STRING,
        defaultValue: '',
      },
      delivery_political: {
        type: Sequelize.STRING,
        defaultValue: '',
      },
      delivery_date: {
        type: Sequelize.DATE,
      },
      delivery_appointment: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      delivery_note: {
        type: Sequelize.TEXT,
        defaultValue: '',
      },
      expenses: {
        type: Sequelize.FLOAT,
        defaultValue: 0,
      },
      notes: {
        type: Sequelize.TEXT,
        defaultValue: '',
      },
      customer_first_name: {
        type: Sequelize.STRING,
        defaultValue: '',
      },
      customer_last_name: {
        type: Sequelize.STRING,
        defaultValue: '',
      },
      customer_phone: {
        type: Sequelize.STRING,
        defaultValue: '',
      },
      is_alert: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      stops: {
        type: Sequelize.JSON,
        allowNull: false,
        defaultValue: '[]',
      },
      broker_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      parent_id: {
        type: Sequelize.INTEGER,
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

    await queryInterface.addIndex('loads', ['status']);
    await queryInterface.addIndex('loads', ['created_at']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('loads');
  },
};
