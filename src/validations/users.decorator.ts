import {registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments} from "class-validator";
import * as UserRepository from "#repos/users.repository";
import { ServerException } from "../common/customExceptions";
import { logger } from "@services";

@ValidatorConstraint({ async: true })
export class IsUserAlreadyExistConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        try {
            const usr = await UserRepository.getUserByEmail(value);
            console.log("CHECKEMAIL:", usr);
            if(usr) return false;
            return true;
        } catch (error: any) {
            logger.error(`DTO Validate: `, error);
            return false;
        }
    }

}

export function IsUserEmailAlreadyExist(validationOptions?: ValidationOptions) {
   return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsUserAlreadyExistConstraint,
        });
   };
}
