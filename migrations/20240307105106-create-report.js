'use strict';
const {Category, User} = require('../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('reports', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      user_id: {
        type: Sequelize.INTEGER,
        // references: {
        //   // This is a reference to another model
        //   model: User,
        //   // This is the column name of the referenced model
        //   key: 'id',
        // }   
      },
      category_id: {
        type: Sequelize.INTEGER,
        // references: {
        //   // This is a reference to another model
        //   model: Category,
        //   // This is the column name of the referenced model
        //   key: 'id',
        // }   
      },
      title: {
        type: Sequelize.STRING
      },
      slug: {
        type: Sequelize.STRING
      },
      authors: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      description: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      keyword: {
        type: Sequelize.STRING
      },
      pubDate: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      isDraft: {
        type: Sequelize.BOOLEAN,
        defaultValue: 1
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
    await queryInterface.dropTable('reports');
  }
};