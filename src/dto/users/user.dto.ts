import { IsEmail, IsString, Length, MinLength } from "class-validator";

export class UpdateProfileDto {
  @IsString()
  @MinLength(5, { message: "FirstName should be minimum of 5 characters" })
  public firstName?: string;

  @IsString()
  @MinLength(5, { message: "LastName should be minimum of 5 characters" })
  public lastName?: string;
}

export class LoginUserDto {
  @IsString()
  @IsEmail({}, { message: "Provided Email is not valid" })
  public username?: string;

  @IsString()
  @MinLength(8, { message: "Password should be minimum of 8 characters" })
  public password?: string;
}