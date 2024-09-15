import { Allow, IsEmail, IsNumber, IsOptional, IsString, Length, MinLength } from "class-validator";
import {IsCategoryNameAlreadyExist, IsCategorySlugAlreadyExist} from "../validations/categories.decorator";
import { Expose } from "class-transformer";

export interface CategoryDTO {
  name?: string;
  slug?: string;
  description?: string;
}

export class CreateCategoryDto implements CategoryDTO {

  @Expose()
  @IsString()
  @IsCategoryNameAlreadyExist({
    message: "Provided $property already exists. Choose another value.",    
  })
  public name?: string;

  @Expose()
  @IsString({ message: "$property is required"})
  @MinLength(5, { message: "$property should be minimum of 5 characters" })
  @IsCategorySlugAlreadyExist({
    message: "Provided $property already exists. Choose another value.",    
  })
  public slug?: string;

  @Expose()
  @IsString({ message: "$property must be string"})
  @IsOptional()
  public description?: string;

}

export class UpdateCategoryDto implements Partial<CategoryDTO> {}