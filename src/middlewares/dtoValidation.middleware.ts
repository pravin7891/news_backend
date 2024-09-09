import { RequestHandler, Request, Response, NextFunction } from "express";
import { plainToInstance } from "class-transformer";
import { validate, ValidationError } from "class-validator";
import { sanitize } from "class-sanitizer";
import { BadRequestException } from "../common/customExceptions";
import isEmpty from "../validations/isEmpty";
import { Op } from "sequelize";

export default function DtoValidate(type: any, skipMissingProperties = true): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    const dtoObj = plainToInstance(type, req.body);
    console.log("DtoObj INIT: ", dtoObj, typeof dtoObj, isEmpty(dtoObj));
    
    validate(dtoObj, { skipMissingProperties, forbidUnknownValues: false }).then(
      (errors: ValidationError[]) => {
        console.log("V ERRORS: ", errors);
        if (errors.length > 0) {
        //   const dtoErrors = errors.map((error: ValidationError) =>
        //     (Object as any).values(error.constraints)).join(", ");
        const erro  = (Object as any).values(errors[0].constraints)[0]
          next(new BadRequestException(erro));
        } else {
            //sanitize the object and call the next middleware
            sanitize(dtoObj);
            if(isEmpty(dtoObj)){
                next(new BadRequestException("data validation failed"));
            } else {
                req.body = dtoObj;
                next();
            }
        }
      }
    );
  };
}