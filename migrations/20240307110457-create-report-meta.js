'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('reports_meta', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      report_id: {
          type: Sequelize.INTEGER,
        references: {
          // This is a reference to another model
          model: 'reports',
          // This is the column name of the referenced model
          key: 'id',
        }          
      },
      content: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      toc: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      key_players: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('reports_meta');
  }
};