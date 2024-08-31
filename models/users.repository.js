import validator from 'validator';
import db from "./indexEs6.js";
const { User, Role, Permission } = await db;
// import Permission from "./permission.js";
import { Op } from "sequelize";

const getAllUsers = async () => {
  try {
    const list = await User.findAll(); 
    return list;
  } finally {}
}

const getUserByPk = async (id) => {
    try {
      const user = await User.findByPk(id); 
      return user;
    } finally {}
}
const getUserByToken = async (token) => {
  try {
    const user = await User.findOne({ 
      attributes: ['id','email', 'isActive', 'isEmailVerified'],
      where: { token } }); 
    return user;
  } finally {}
}
const getUserByEmail = async (email) => {
  try {
    const user = await User.findOne({ 
      attributes: ['id','email', 'password', 'isActive', 'isEmailVerified'],
      where: { email } }); 
    return user;
  } finally {}
}
const getUserProfile = async ( id ) => {
  try {
    const user = await User.findOne({ 
      attributes: [ 'firstName', 'lastName', 'email'],
      include: [
        { 
          model: Role, 
          as: "roles", 
          attributes: ['id', 'name']        
        },
      ], 
      where: { id } }); 
    return user;
  } finally {}
}
const getUserACLPermissions = async (email) => {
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
const storeUser = async (createObj) => {
  try {
    return await User.create(createObj); 
  } finally {}
}

const bulkDeleteByIds = async (ids=[]) => {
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
export  {
  getAllUsers, 
  storeUser, 
  getUserByPk, 
  getUserByEmail, 
  bulkDeleteByIds, 
  getUserACLPermissions, 
  getUserProfile,
  getUserByToken
}