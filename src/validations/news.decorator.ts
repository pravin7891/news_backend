import {registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments} from "class-validator";
import * as NewsRepository from "#repos/news.repository";

@ValidatorConstraint({ async: true })
export class IsNewsSlugAlreadyExistConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        
        const post = await NewsRepository.getNewsBySlug(value, false, false);
        if(post) return false;
        return true;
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
