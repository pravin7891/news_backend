const { Sequelize, Agency } = require('.');
import { Op } from "sequelize";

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
        attributes:['id', 'name','slug', 'website', 'contact_name', 'email_id'],
        // include: [
        //   { model: Report, as: "reports", attributes: [
        //     [ Sequelize.fn('COUNT', Sequelize.col('reports.id')), 'reportsCount']
        //   ] },
        // ], 
        group: ['id'],
        subQuery: false        
      }
      options.where = { ...where }
      const resultCount = await Agency.count({
        where
      });
      options.where = where; 
      const list = await Agency.findAll(options); 
      return { list, totalCount: resultCount};
    } finally {}
}

const createAgency = async (data) => {
  try {
    return await Agency.create(data); 
  } finally {}
}

const bulkDeleteByIds = async (ids=[]) => {
  try {
    return await Agency.destroy({
      where: {
        id: {
          [Op.in]: ids
        }
      }
    });
  } finally {}
}

export  {
  getAll, createAgency, bulkDeleteByIds
}