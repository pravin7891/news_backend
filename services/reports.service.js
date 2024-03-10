const {Report} = require('../models');

const getAll = async (id) => {
    try {
      const reports = await Report.findAll(); 
      return reports;
    } finally {}
}

module.exports = {
  getAll
}