'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query("DELETE FROM `load_statuses_logs` WHERE `status` <> 'available'");
    await queryInterface.changeColumn('load_statuses_logs', 'status', {
      type: Sequelize.ENUM(
        'available',
        'accepted',
        'open',
        'covered',
        'dispatched',
        'at_pickup',
        'loaded',
        'in_transit',
        'at_consigned',
        'delivered',
        'tonu',
      ),
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.query("DELETE FROM `load_statuses_logs` WHERE `status` <> 'available'");
    await queryInterface.changeColumn('load_statuses_logs', 'status', {
      type: Sequelize.ENUM(
        'available',
        'pending_unseen',
        'pending_seen',
        'approved',
        'rejected',
        'pending_pick_up',
        'in_transit',
        'pending_drop_off',
        'pending_paperwork',
        'completed',
        'paperwork_failed',
        'canceled',
        'paperwork_not_received',
        'paperwork_entered',
        'paperwork_received',
        'paperwork_in_the_process_by_factoring',
        'payment_waiting_on_the_broker',
        'payment_complete',
        'please_call',
      ),
      allowNull: false,
    });
  },
};
