import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Destination } from './entities/destination.entity';
import { Category } from '../categories/entities/category.entity';
import { DestinationsController } from './destinations.controller';
import { DestinationsService } from './destinations.service';

@Module({
  imports: [TypeOrmModule.forFeature([Destination, Category])],
  controllers: [DestinationsController],
  providers: [DestinationsService],
})
export class DestinationsModule {}
