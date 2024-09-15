import { IsArray, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, Length, MinLength } from "class-validator";
import { IsRoleAlreadyExist, IsPermissionAlreadyExist } from "../validations/acl.decorator";

// Role
export interface RoleDTO {
  name?: string;
  description?: string;
}
export class CreateRoleDto implements RoleDTO {
  @IsString({ message: "$property is required"})
  @IsNotEmpty({ message: "$property is required" })
  public description?: string;

  @IsString()
  @IsRoleAlreadyExist({
    message: "Provided $property already exists. Choose another value.",    
  })
  public name?: string;  
}

export class PatchRoleDto implements Partial<RoleDTO> {}

// Permission
export interface PermissionDTO {
    name?: string;
    description?: string;
  }
export class CreatePermissionDto implements PermissionDTO {
    @IsString({ message: "Name is required"})
    @IsPermissionAlreadyExist({
        message: "Provided $property already exists. Choose another value.",    
      })
    public name?: string;
  
    @IsString({ message: "description must be string"})
    @IsOptional()
    public description?: string;
}
  
export class PatchPermissionDto implements Partial<PermissionDTO> {}

export class AssignPermissionDto {
    @IsNumber()
    public roleId?: string;
  
    @IsArray({ message: "permissions must be array"})
    @IsOptional()
    public permissions?: Array<any>;
}
export class AssignRoleDto {
    @IsNumber()
    public userId?: string;
  
    @IsArray({ message: "roles must be array"})
    @IsOptional()
    public roles?: Array<any>;
}