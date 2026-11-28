import { IsInt, IsNotEmpty, Min } from 'class-validator';

export class CreateFavoriteDto {
  @IsNotEmpty({ message: 'destinationId is required.' })
  @IsInt({ message: 'destinationId must be a number.' })
  @Min(1, { message: 'destinationId must be a positive number.' })
  destinationId: number;
}
