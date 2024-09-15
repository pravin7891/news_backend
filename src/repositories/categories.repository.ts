import db from "#models";
const { Category } : { Category?: any } = await db;
// import Permission from "./permission";
import { Op, where } from "sequelize";
import { getCurrentDT } from '#utils';
import { BadRequestException } from '../common/customExceptions';
import isEmpty from '../validations/isEmpty';

interface FindOptions {
  attributes?: any,
  where?: any,
  limit?: any,
  offset?: any,
  order?: any,
  group?: any,
  subQuery?: any,
}
export const getAll = async (page=1, perPage=15, sortOn='createdAt', sortBy='DESC') => {
    try {
      const offset = (page - 1) * perPage;
      const where = {}
      const options: FindOptions = { 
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
export const findByName = async (name: string) => {
  try {
    return await Category.findOne({
      where: { name }
    }); 
  } finally {}
}
export const findBySlug = async (slug: string) => {
  try {
    return await Category.findOne({
      where: { slug }
    }); 
  } finally {}
}

export const createCategory = async (data: object) => {
  try {
    return await Category.create(data); 
  } finally {}
}

export const update = async (id: number, updateObj: object) => {
  try {
    return await Category.update(updateObj, { where: { id }}); 
  } finally {}
}

export const updateWithInstance = async (cat: any, updateObj: object) => {
  try {
    return await cat.update(updateObj); 
  } finally {}
}

export const bulkDeleteByIds = async (ids=[]) => {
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