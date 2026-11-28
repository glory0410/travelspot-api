import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateDestinationDto {
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'destinationName must not be empty.' })
  @IsString({ message: 'destinationName must be a string.' })
  @MaxLength(150, { message: 'destinationName must not exceed 150 characters.' })
  destinationName?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'description must not be empty.' })
  @IsString({ message: 'description must be a string.' })
  @MaxLength(2000, { message: 'description must not exceed 2000 characters.' })
  description?: string;

  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'address must not be empty.' })
  @IsString({ message: 'address must be a string.' })
  @MaxLength(255, { message: 'address must not exceed 255 characters.' })
  address?: string;

  @IsOptional()
  @IsNumber({}, { message: 'latitude must be a number.' })
  @Min(-90, { message: 'latitude must be between -90 and 90.' })
  @Max(90, { message: 'latitude must be between -90 and 90.' })
  latitude?: number;

  @IsOptional()
  @IsNumber({}, { message: 'longitude must be a number.' })
  @Min(-180, { message: 'longitude must be between -180 and 180.' })
  @Max(180, { message: 'longitude must be between -180 and 180.' })
  longitude?: number;

  @IsOptional()
  @IsInt({ message: 'categoryId must be a number.' })
  @Min(1, { message: 'categoryId must be a positive number.' })
  categoryId?: number;
}
