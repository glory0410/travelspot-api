import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';

export class ReplaceCategoryDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'categoryName is required.' })
  @IsString({ message: 'categoryName must be a string.' })
  @MaxLength(100, { message: 'categoryName must not exceed 100 characters.' })
  categoryName: string;

  @IsNotEmpty({ message: 'categoryDescription is required.' })
  @IsString({ message: 'categoryDescription must be a string.' })
  @MaxLength(1000, { message: 'categoryDescription must not exceed 1000 characters.' })
  categoryDescription: string;
}
