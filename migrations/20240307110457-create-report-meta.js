'use strict';
const Report = require('../models/report');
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
          type: DataTypes.INTEGER,
          references: {
            // This is a reference to another model
            model: Report,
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
        type: Sequelize.DATE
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