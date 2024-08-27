const { Sequelize, Category, Report } = require('.');
const { Op } = require("sequelize");

const getAll = async (page=1, perPage=15, sortOn='createdAt', sortBy='DESC') => {
    try {
      const offset = (page - 1) * perPage;
      const where = {}
      const options = { 
        order: [
          [sortOn, sortBy.toUpperCase()]
        ],
        offset,
        limit: perPage,
        attributes:['id', 'name','slug', 'description', 'createdAt'],
        // include: [
        //   { model: Report, as: "reports", attributes: [
        //     [ Sequelize.fn('COUNT', Sequelize.col('reports.id')), 'reportsCount']
        //   ] },
        // ], 
        group: ['id'],
        subQuery: false        
      }
      options.where = { ...where }
      const resultCount = await Category.count({
        where
      });
      options.where = where; 
      const list = await Category.findAll(options); 
      return { list, totalCount: resultCount};
    } finally {}
}

const createCategory = async (data) => {
  try {
    return await Category.create(data); 
  } finally {}
}

const bulkDeleteByIds = async (ids=[]) => {
  try {
    return await Category.destroy({
      where: {
        id: {
          [Op.in]: ids
        }
      }
    });
  } finally {}
}

module.exports = {
  getAll, createCategory, bulkDeleteByIds
}