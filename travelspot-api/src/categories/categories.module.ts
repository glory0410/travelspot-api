import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { Destination } from '../destinations/entities/destination.entity';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './categories.service';

@Module({
  imports: [TypeOrmModule.forFeature([Category, Destination])],
  controllers: [CategoriesController],
  providers: [CategoriesService],
})
export class CategoriesModule {}
