"use strict";
import db from "#models";
const { Agency }: { Agency?: any } = await db;
import { Op } from "sequelize";

export const getAll = async (s="", page=1, perPage=15, sortOn='createdAt', sortBy='DESC') => {
    try {
      const offset = (page - 1) * perPage;
      const where = {}
      const options: any = { 
        order: [
          [sortOn, sortBy.toUpperCase()]
        ],
        offset,
        limit: perPage,
        attributes:['id', 'name','slug', 'website', 'contact_name', 'email_id', 'isActive'],
        // include: [
        //   { model: Report, as: "reports", attributes: [
        //     [ Sequelize.fn('COUNT', Sequelize.col('reports.id')), 'reportsCount']
        //   ] },
        // ], 
        // group: ['id'],
        // subQuery: false        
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
export const findOne = async (id: number) => {
  try {
    return await Agency.findOne({ 
      where: { id } }); 
  } finally {}
}

export const findByName = async (name: string) => {
  try {
    return await Agency.findOne({ 
      where: { name } }); 
  } finally {}
}

export const findBySlug = async (slug: string) => {
  try {
    return await Agency.findOne({ 
      where: { slug } }); 
  } finally {}
}
export const store = async (data: object) => {
  try {
    return await Agency.create(data); 
  } finally {}
}

export const update = async (id: number, updateObj: object) => {
  try {    
    return await Agency.update(updateObj, {
      where: {
        id
      }
    });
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