import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

export class QueryDestinationsDto extends PaginationQueryDto {
  @IsOptional()
  @IsString({ message: 'search must be a string.' })
  @MaxLength(100, { message: 'search must not exceed 100 characters.' })
  search?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'categoryId must be a number.' })
  @Min(1, { message: 'categoryId must be a positive number.' })
  categoryId?: number;

  @IsOptional()
  @IsIn(['destinationName', '-destinationName'], {
    message: 'sort must be destinationName or -destinationName.',
  })
  sort: string = 'destinationName';
}
