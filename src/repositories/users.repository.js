import validator from 'validator';
import db from "#models";
const { User, Role, Permission, Loginhistory, News } = await db;
// import Permission from "./permission";
import { Op } from "sequelize";
import { getCurrentDT } from '#utils';

export const getAllUsers = async () => {
  try {
    const list = await User.findAll(); 
    return list;
  } finally {}
}

export const getUserByPk = async (id) => {
    try {
      const opt = {}
      opt.include = [];
      if(includeUser){
        opt.include.push({ model: News, as: "news"})
      }
      const user = await User.findByPk(id, opt); 
      return user;
    } finally {}
}
export const getUserByToken = async (token) => {
  try {
    const whereObj = {}
    whereObj.token = token;
    whereObj.isActive = true;
    whereObj.tokenExpireAt = {};
    whereObj.tokenExpireAt[Op.gte] =  getCurrentDT();
    const user = await User.findOne({ 
      attributes: ['id','email', 'isActive'],
      where: { ...whereObj } 
    }); 
    console.log("WHERE: ", whereObj);
    return user;
  } finally {}
}
export const getUserByEmail = async (email) => {
  try {
    const user = await User.findOne({ 
      attributes: ['id','firstName', 'lastName', 'email', 'password', 'isActive', 'isEmailVerified'],
      where: { email } }); 
    return user;
  } finally {}
}
export const getUserProfile = async ( id ) => {
  try {
    const user = await User.findOne({ 
      attributes: [ 'firstName', 'lastName', 'email'],
      include: [
        { 
          model: Role, 
          as: "roles", 
          attributes: ['id', 'name']        
        },
        { model: News, as: "news"}
      ], 
      where: { id } }); 
    return user;
  } finally {}
}
export const getUserACLPermissions = async (email) => {
  try {
    const where = {};
    //console.log('email: ', email, isNumeric(email));
    if (typeof email == 'string') {
      where.email = email
    } else {
      where.id = email
    }
    console.log('WHERE', where);
    const user = await User.findOne({ 
      include: [
        { 
          model: Role, 
          as: "roles", 
          include: {
            model: Permission,
            as: 'permissions'
          } 
        },
      ],      
      where
    }); 
    return user;
  } finally {}
}
export const storeUser = async (createObj) => {
  try {
    return await User.create(createObj); 
  } finally {}
}

export const bulkDeleteByIds = async (ids=[]) => {
  try {
    return await User.destroy({
      where: {
        id: {
          [Op.in]: ids
        }
      }
    });
  } finally {}
}

export const updateUser = async (user, updateObj) => {
  try {
    return await user.update(updateObj);
  } finally {}
}