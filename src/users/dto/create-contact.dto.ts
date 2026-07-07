import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";

export class CreateContactDto {
    @IsString()
    @IsNotEmpty()
    @Length(1, 15)
    phone: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    address: string;
}