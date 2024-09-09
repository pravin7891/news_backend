'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports =  {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    return queryInterface.bulkInsert('categories', [
      {
      name: 'Life Sciences',
      slug: 'life-sciences',
      description: '',
    },
    {
      name: 'Consumer Goods',
      slug: 'consumer-goods',
      description: '',
    },
    {
      name: 'Materials & Chemicals',
      slug: 'materials-and-chemicals',
      description: '',
    },
    {
      name: 'Food & Beverages',
      slug: 'food-and-beverages',
      description: '',
    },
    {
      name: 'Energy & Power',
      slug: 'energy-and-power',
      description: '',
    },
    {
      name: 'Semiconductor & Electronics',
      slug: 'semiconductor-and-electronics',
      description: '',
    },
    {
      name: 'ICT & Media',
      slug: 'ict-and-media',
      description: '',
    }
  ]);
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    return queryInterface.bulkDelete('categories', null, {});
  }
};
