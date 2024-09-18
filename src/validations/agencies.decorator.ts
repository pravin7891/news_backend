import {registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments} from "class-validator";
import * as AgencyRepository from "#repos/agencies.repository";
import { logger } from "@services";

@ValidatorConstraint({ async: true })
export class IsAgencyNameAlreadyExistConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        try {
            const rsrce = await AgencyRepository.findByName(value);
            if(rsrce) return false;
            return true; 
            } catch (error: any) {
                logger.error(error.message);
                return false;
            }
    }
}

export function IsAgencyNameAlreadyExist(validationOptions?: ValidationOptions) {
   return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsAgencyNameAlreadyExistConstraint,
        });
   };
}

// Check Unique SLug
@ValidatorConstraint({ async: true })
export class IsAgencySlugAlreadyExistConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        try {
            const rsrce = await AgencyRepository.findBySlug(value);
            if(rsrce) return false;
            return true; 
            } catch (error: any) {
                logger.error(error.message);
                return false;
            }
    }
}

export function IsAgencySlugAlreadyExist(validationOptions?: ValidationOptions) {
   return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsAgencySlugAlreadyExistConstraint,
        });
   };
}
