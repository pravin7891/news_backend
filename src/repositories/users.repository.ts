import db from "#models";
const { User, Role, Permission, News } : { User?: any, Role?: any, Permission?: any, News?: any } = await db;
// import Permission from "./permission";
import { Op, where } from "sequelize";
import { getCurrentDT } from '#utils';
import { BadRequestException } from '../common/customExceptions';
import isEmpty from '../validations/isEmpty';

export const getAllUsers = async (s: string, page: number, perPage: number, sortOn: string ='createdAt', sortBy: string ='DESC') => {
  try {
    const where: any = {};

    if(!isEmpty(s)){
      where[Op.or] = [
        {
          firstName: {
            [Op.like]: `%${s}%`
          }
        }
      ]
    }
    const offset = (page - 1) * perPage;
    const options = {
      attributes: {
        exclude: ["password", "emailVerificationCode", "token", "tokenExpireAt",]
      },
      // include: [
      //   { model: UploadedFile, as: "files"},
      // ],
      order: [
        [sortOn, sortBy.toUpperCase()]
      ],
      offset,
      limit: perPage
    }
    const { count, rows } = await User.findAndCountAll(options);
    return { list: rows, totalCount: count};
  } finally {}
}

export const getUserByPk = async (id:number, includeNews=false) => {
    try {
      const opt: { include?: Array<any> } = {}
      opt.include = [];
      if(includeNews){
        opt.include.push({ model: News, as: "news"})
      }
      const user = await User.findByPk(id, opt); 
      return user;
    } finally {}
}
export const getUserByToken = async (token: string) => {
  try {
    const whereObj: { token?: string, isActive?: boolean, tokenExpireAt?: any} = {}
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
export const getUserByEmail = async (email: string) => {
  try {
    const user = await User.findOne({ 
      attributes: ['id', 'firstName', 'lastName', 'email', 'password', 'isActive', 'isEmailVerified'],
      where: { email } }); 
    return user;
  } finally {}
}
export const getUserProfile = async ( id: number ) => {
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
export const getUserACLPermissions = async (email: string) => {
  try {
    const where: { email?: string, id?: number} = {};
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
export const storeUser = async (createObj: object) => {
  try {
    console.log('STIREUSER', createObj)
    // catch (e) {
    //   console.log('STIREUSER ERR',e)
    //   throw new BadRequestException(e.message)
      
    // }
    return await User.create(createObj); 
  }  finally { }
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

export const update = async (id: any, updateObj: object) => {
  try {
    return await User.update(updateObj, { where: { id }});
  } finally {}
}

export const updateWithInstance = async (user: any, updateObj: object) => {
  try {
    return await user.save(updateObj);
  } finally {}
}