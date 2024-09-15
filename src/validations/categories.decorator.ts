import {registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments} from "class-validator";
import * as CategoryRepository from "#repos/categories.repository";
import { logger } from "@services";

@ValidatorConstraint({ async: true })
export class IsCategoryNameAlreadyExistConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        try {
            const rsrce = await CategoryRepository.findByName(value);
            if(rsrce) return false;
            return true; 
            } catch (error: any) {
                logger.error(error.message);
                return false;
            }
    }
}

export function IsCategoryNameAlreadyExist(validationOptions?: ValidationOptions) {
   return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsCategoryNameAlreadyExistConstraint,
        });
   };
}

// Check Unique SLug
@ValidatorConstraint({ async: true })
export class IsCategorySlugAlreadyExistConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        try {
            const rsrce = await CategoryRepository.findBySlug(value);
            if(rsrce) return false;
            return true; 
            } catch (error: any) {
                logger.error(error.message);
                return false;
            }
    }
}

export function IsCategorySlugAlreadyExist(validationOptions?: ValidationOptions) {
   return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsCategorySlugAlreadyExistConstraint,
        });
   };
}
