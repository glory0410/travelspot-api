import { IsEnum, IsOptional } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { UserRole } from '../../common/user-role.enum';

export class QueryUsersDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(UserRole, { message: 'userRole must be either Tourist or Admin.' })
  userRole?: UserRole;
}
