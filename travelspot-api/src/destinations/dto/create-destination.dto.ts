import { IsInt, IsNotEmpty, IsNumber, IsString, Max, MaxLength, Min } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateDestinationDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'destinationName is required.' })
  @IsString({ message: 'destinationName must be a string.' })
  @MaxLength(150, { message: 'destinationName must not exceed 150 characters.' })
  destinationName: string;

  @IsNotEmpty({ message: 'description is required.' })
  @IsString({ message: 'description must be a string.' })
  @MaxLength(2000, { message: 'description must not exceed 2000 characters.' })
  description: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'address is required.' })
  @IsString({ message: 'address must be a string.' })
  @MaxLength(255, { message: 'address must not exceed 255 characters.' })
  address: string;

  @IsNotEmpty({ message: 'latitude is required.' })
  @IsNumber({}, { message: 'latitude must be a number.' })
  @Min(-90, { message: 'latitude must be between -90 and 90.' })
  @Max(90, { message: 'latitude must be between -90 and 90.' })
  latitude: number;

  @IsNotEmpty({ message: 'longitude is required.' })
  @IsNumber({}, { message: 'longitude must be a number.' })
  @Min(-180, { message: 'longitude must be between -180 and 180.' })
  @Max(180, { message: 'longitude must be between -180 and 180.' })
  longitude: number;

  @IsNotEmpty({ message: 'categoryId is required.' })
  @IsInt({ message: 'categoryId must be a number.' })
  @Min(1, { message: 'categoryId must be a positive number.' })
  categoryId: number;
}
