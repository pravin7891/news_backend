import validator from 'validator';
import db from "#models";
const { Loginhistory } = await db;
// import Permission from "./permission.js";
import { Op } from "sequelize";
import { TABLE_COLUMNS }from "./../constants/index.js";

export const findByPk = async (id) => {
    try {
      const lh = await Loginhistory.findByPk(id); 
      return lh;
    } finally {}
}

export const findOneByUserId = async (email) => {
  try {
    const lh = await Loginhistory.findOne({ 
      attributes: ['id','email', 'password', 'isActive', 'isEmailVerified'],
      where: { email } }); 
    return lh;
  } finally {}
}
export const store = async (createObj) => {
  try {
    return await Loginhistory.create(createObj); 
  } finally {}
}

export const bulkDeleteByUserId = async (ids=[]) => {
  try {
    return await Loginhistory.destroy({
      where: {
        id: {
          [Op.in]: ids
        }
      }
    });
  } finally {}
}
export const bulkUpdateByIds = async (ids, updateObj) => {
  try {
    return await Loginhistory.update(updateObj, {
      where: {
        id: {
          [Op.in]: ids
        }
      }
    });
  } finally {}
}
export const markInvalid = async (id, col = TABLE_COLUMNS.PK) => {
  try {
    let column="";
    switch (col) {
      case TABLE_COLUMNS.USERID:
          column = "userId"
        break;
    
      case TABLE_COLUMNS.PK:
      default:
        column = "id"
        break;
    }
    return await Loginhistory.update({
      isActive: false
    }, {
      where: {
        [column]: id
      }
    });
  } finally {}
}
