import { IsEmail, IsNumber, IsOptional, IsString, Length, MinLength } from "class-validator";
import {IsUserEmailAlreadyExist} from "../validations/users.decorator";
import { IsNewsSlugAlreadyExist } from "../validations/news.decorator";
export interface NewsDTO {
  userId?: string;
  headline?: string;
  slug?: string;
  description?: string;
  content?: string;
}
export class CreateNewsDto implements NewsDTO {
  @IsNumber(undefined, { message: "User id is required and must be number"})
  @IsOptional()
  public userId?: string;

  @IsString({ message: "Headline is required"})
  @MinLength(5, { message: "Headline should be minimum of 5 characters" })
  public headline?: string;

  @IsString({ message: "Slug is required"})
  @MinLength(5, { message: "Slug should be minimum of 5 characters" })
  @IsNewsSlugAlreadyExist({
    message: "Provided $property already exists. Choose another value.",    
  })
  public slug?: string;

  @IsString({ message: "Description is required"})
  @MinLength(5, { message: "Description should be minimum of 5 characters" })
  public description?: string;

  @IsString({ message: "Content is required"})
  public content?: string;
}

export class PatchNewsDto implements Partial<NewsDTO> {}
