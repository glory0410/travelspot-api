import { IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class UpdateReviewDto {
  @IsOptional()
  @IsInt({ message: 'rating must be a whole number.' })
  @Min(1, { message: 'rating must be between 1 and 5.' })
  @Max(5, { message: 'rating must be between 1 and 5.' })
  rating?: number;

  @IsOptional()
  @IsString({ message: 'comment must be a string.' })
  @MaxLength(1000, { message: 'comment must not exceed 1000 characters.' })
  comment?: string;
}
