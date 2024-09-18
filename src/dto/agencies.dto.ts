import { IsNotEmpty, IsEmail, IsNumber, IsOptional, IsPhoneNumber, IsString, Length, MinLength } from "class-validator";
import { IsAgencyNameAlreadyExist, IsAgencySlugAlreadyExist } from "../validations/agencies.decorator";

export interface AgencyDTO {
  name?: string,
  slug?: string,
  website?: string,
  contact_name?: string,
  email_id?: string,
  contact_number?: string,
  isActive?: boolean
}

export class CreateAgencyDto implements AgencyDTO {

  @IsString()
  @IsNotEmpty()
  @IsAgencyNameAlreadyExist({
    message: "Provided $property already exists. Choose another value.",    
  })
  public name: string;

  @IsString({ message: "$property is required"})
  @IsNotEmpty()
  @IsAgencySlugAlreadyExist({
    message: "Provided $property already exists. Choose another value.",    
  })
  public slug: string;

  @IsString({ message: "$property is required"})
  public website?: string;

  @IsString({ message: "$property is required"})
  public contact_name?: string;

  @IsEmail({ message: "$property is required"})
  public email_id?: string;

  @IsPhoneNumber("IN")
  public contact_number?: string;
}

export class UpdateAgencyDto implements Partial<AgencyDTO> {}