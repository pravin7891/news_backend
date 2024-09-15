import { IsEmail, IsNumber, IsOptional, IsString, Length, MinLength } from "class-validator";
import {IsUserEmailAlreadyExist} from "../validations/users.decorator";
export interface UserDTO {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  profilePicture?: Buffer;
}
export class CreateUserDto implements UserDTO {
  @IsString({ message: "User id is required and must be number"})
  public firstName?: string;

  @IsString({ message: "Headline is required"})
  @MinLength(5, { message: "Headline should be minimum of 5 characters" })
  public headline?: string;

  @IsEmail()
  @IsUserEmailAlreadyExist({
    message: "Provided $property already exists. Choose another value.",    
  })
  public email?: string;

  @IsString({ message: "$property is required"})
  @MinLength(5, { message: "$property should be minimum of 5 characters" })
  public password?: string;

  @IsString({ message: "$property is required"})
  public profilePicture?: Buffer;
}

export class PatchUserDto implements Partial<UserDTO> {}
export class UpdateProfileDto implements Partial<UserDTO> {}

export class LoginUserDto {
  @IsString()
  @IsEmail({}, { message: "Provided Email is not valid" })
  public username?: string;

  @IsString()
  @MinLength(8, { message: "Password should be minimum of 8 characters" })
  public password?: string;
}
