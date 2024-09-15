"use strict";
import db from "#models";
const { Agency }: { Agency?: any } = await db;
import { Op } from "sequelize";

export const getAll = async (page=1, perPage=15, sortOn='createdAt', sortBy='DESC') => {
    try {
      const offset = (page - 1) * perPage;
      const where = {}
      const options: any = { 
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

export const createAgency = async (data: object) => {
  try {
    return await Agency.create(data); 
  } finally {}
}

export const bulkDeleteByIds = async (ids=[]) => {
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