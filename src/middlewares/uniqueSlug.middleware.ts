import { RequestHandler, Request, Response, NextFunction } from "express";
import { BadRequestException } from "../common/customExceptions";
import db from "#models";
const dbRes = await db;
import { Model, Op } from "sequelize";
import isEmpty from "../validations/isEmpty";
// const dbRes = await db;
export default function UniqueValue(field: string, model: string, exceptId: boolean = false,  columnName = 'slug', ): RequestHandler {
  return async (req: Request, res: Response, next: NextFunction) => {
    const DnyModel = dbRes[model] || undefined;
    const value  = req.body[field] ?? null;
    if (!DnyModel) {
      next(new BadRequestException("data not provided"));
    }
    const optsWhere = {
      [columnName]: value
    }
    if(exceptId && req.params?.id){
      optsWhere.id = {
        [Op.notIn]: [req.params?.id]
      }
    }
    const row = await DnyModel.findOne({ where: optsWhere})
    if(!isEmpty(row)){
      next(new BadRequestException("Slug is already taken"));
    }
    // db.then(async (results) => {
    //   const row = await results[model].findOne({ where: { [columnName]: value }})
    //   console.log("Results: ", row);
    // })
    next();
  };
}