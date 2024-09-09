'use strict';
// import bcrypt from "bcrypt";
const bcrypt = require("bcrypt");
/** @type {import('sequelize-cli').Migration} */
module.exports = {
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
    return queryInterface.bulkInsert('users', [{
      firstName: 'Admin',
      email: 'pravin7891@gmail.com',
      password: bcrypt.hashSync('Express1234', bcrypt.genSaltSync(8)),
    },
    {
      firstName: 'Editor',
      email: 'editor@example.com',
      password: bcrypt.hashSync('Express1234', bcrypt.genSaltSync(8)),
    }]);
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    return queryInterface.bulkDelete('users', null, {});
  }
};
