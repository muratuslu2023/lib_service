import { isEmail, IsNotEmpty, IsString, ValidateNested } from "class-validator";
import { CreateContactDto } from "./create-contact.dto";
import { Type } from "class-transformer";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    username: string;

    @IsString()
    @IsNotEmpty()
    password: string;

    @ValidateNested()
    @Type(() => CreateContactDto)
    contact: CreateContactDto;

}
