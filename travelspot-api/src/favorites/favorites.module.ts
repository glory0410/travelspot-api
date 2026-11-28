import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Favorite } from './entities/favorite.entity';
import { Destination } from '../destinations/entities/destination.entity';
import { FavoritesController } from './favorites.controller';
import { FavoritesService } from './favorites.service';

@Module({
  imports: [TypeOrmModule.forFeature([Favorite, Destination])],
  controllers: [FavoritesController],
  providers: [FavoritesService],
})
export class FavoritesModule {}
