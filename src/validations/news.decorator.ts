import {registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments} from "class-validator";
import * as NewsRepository from "#repos/news.repository";
import { logger } from "@services";

@ValidatorConstraint({ async: true })
export class IsNewsSlugAlreadyExistConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        try {
            const post = await NewsRepository.getNewsBySlug(value, false, false);
            if(post) return false;
            return true; 
            } catch (error: any) {
                logger.error(error.message);
                return false;
            }
    }
}

export function IsNewsSlugAlreadyExist(validationOptions?: ValidationOptions) {
   return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsNewsSlugAlreadyExistConstraint,
        });
   };
}
