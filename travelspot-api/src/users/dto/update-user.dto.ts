import { IsEmail, IsOptional, IsString, Matches, MaxLength, MinLength, IsNotEmpty } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateUserDto {
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'fullName must not be empty.' })
  @IsString({ message: 'fullName must be a string.' })
  @MaxLength(100, { message: 'fullName must not exceed 100 characters.' })
  fullName?: string;

  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  @IsEmail({}, { message: 'email must be a valid email address.' })
  @MaxLength(150, { message: 'email must not exceed 150 characters.' })
  email?: string;

  @IsOptional()
  @IsString({ message: 'password must be a string.' })
  @MinLength(8, { message: 'password must be at least 8 characters.' })
  @MaxLength(64, { message: 'password must not exceed 64 characters.' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, { message: 'password must contain at least one letter and one number.' })
  password?: string;
}
