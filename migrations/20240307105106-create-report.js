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
      userId: {
        type: Sequelize.INTEGER,
        // references: {
        //   // This is a reference to another model
        //   model: User,
        //   // This is the column name of the referenced model
        //   key: 'id',
        // }   
      },
      categoryId: {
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
        type: Sequelize.TEXT('medium'),
        allowNull: true,
      },
      keyword: {
        type: Sequelize.STRING
      },
      infoTitle: {
        type: Sequelize.TEXT('medium'),
        allowNull: true
      },
      cagr: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      region: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      pages: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      baseYear: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      forecastYear: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      marketSizeBaseYear: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      marketSizeForecastYear: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      singleUser: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      multiUser: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      corporateUser: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      metaTitle: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      metaDescription: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      metaKeywords: {
        type: Sequelize.STRING,
        allowNull: true,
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