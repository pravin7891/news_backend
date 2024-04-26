const { isEmail, isNumeric } = require('validator');
const { User, Role, Permission } = require('.');
const { Op } = require("sequelize");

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
const getUserByEmail = async (email) => {
  try {
    const user = await User.findOne({ 
      attributes: ['id','email', 'password', 'isActive', 'isEmailVerified'],
      where: { email } }); 
    return user;
  } finally {}
}
const getUserProfile = async (email) => {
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
      where: { email } }); 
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
module.exports = {
  getAllUsers, storeUser, getUserByPk, getUserByEmail, bulkDeleteByIds, getUserACLPermissions, getUserProfile
}