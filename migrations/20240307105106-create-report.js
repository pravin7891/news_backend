'use strict';
const Category = require('../models/category');
const User = require('../models/user');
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
        type: Sequelize.STRING,
        references: {
          // This is a reference to another model
          model: User,
          // This is the column name of the referenced model
          key: 'id',
        }   
      },
      category_id: {
        type: Sequelize.STRING,
        references: {
          // This is a reference to another model
          model: Category,
          // This is the column name of the referenced model
          key: 'id',
        }   
      },
      title: {
        type: Sequelize.STRING
      },
      slug: {
        type: Sequelize.STRING
      },
      authors: {
        type: Sequelize.STRING
      },
      description: {
        type: Sequelize.STRING
      },
      keyword: {
        type: Sequelize.STRING
      },
      pubDate: {
        type: Sequelize.DATE
      },
      isDraft: {
        type: Sequelize.BOOLEAN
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
    await queryInterface.dropTable('reports');
  }
};