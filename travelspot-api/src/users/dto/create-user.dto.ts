import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength, Matches } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateUserDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'fullName is required.' })
  @IsString({ message: 'fullName must be a string.' })
  @MaxLength(100, { message: 'fullName must not exceed 100 characters.' })
  fullName: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  @IsNotEmpty({ message: 'email is required.' })
  @IsEmail({}, { message: 'email must be a valid email address.' })
  @MaxLength(150, { message: 'email must not exceed 150 characters.' })
  email: string;

  @IsNotEmpty({ message: 'password is required.' })
  @IsString({ message: 'password must be a string.' })
  @MinLength(8, { message: 'password must be at least 8 characters.' })
  @MaxLength(64, { message: 'password must not exceed 64 characters.' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, { message: 'password must contain at least one letter and one number.' })
  password: string;
}
