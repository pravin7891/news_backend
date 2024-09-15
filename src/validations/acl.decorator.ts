import {registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments} from "class-validator";
import * as AclRepository from "#repos/acl.repository";
import { ServerException } from "../common/customExceptions";
import { logger } from "@services";

@ValidatorConstraint({ async: true })
export class IsPermissionAlreadyExistConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        try {
            const resource = await AclRepository.getRoleByName(value);
            if(resource) return false;
            return true;
        } catch (error: any) {
            return false;
        }
    }

}

export function IsPermissionAlreadyExist(validationOptions?: ValidationOptions) {
   return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsPermissionAlreadyExistConstraint,
        });
   };
}

@ValidatorConstraint({ async: true })
export class IsRoleAlreadyExistConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        try {
            const resource = await AclRepository.getRoleByName(value);
            if(resource) return false;
            return true;
        } catch (error: any) {
            return false;
        }
    }

}

export function IsRoleAlreadyExist(validationOptions?: ValidationOptions) {
   return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsRoleAlreadyExistConstraint,
        });
   };
}
