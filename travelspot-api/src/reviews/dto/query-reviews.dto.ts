import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

export class QueryReviewsDto extends PaginationQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'destinationId must be a number.' })
  @Min(1, { message: 'destinationId must be a positive number.' })
  destinationId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'userId must be a number.' })
  @Min(1, { message: 'userId must be a positive number.' })
  userId?: number;
}
