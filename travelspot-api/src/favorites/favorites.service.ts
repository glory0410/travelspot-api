import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Favorite } from './entities/favorite.entity';
import { Destination } from '../destinations/entities/destination.entity';
import { CreateFavoriteDto } from './dto/create-favorite.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { AuthUser } from '../auth/decorators/current-user.decorator';
import { paginate } from '../common/paginate';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(Favorite) private readonly favorites: Repository<Favorite>,
    @InjectRepository(Destination) private readonly destinations: Repository<Destination>,
  ) {}

  async findMine(query: PaginationQueryDto, user: AuthUser) {
    const { page, limit } = query;
    const [rows, total] = await this.favorites.findAndCount({
      where: { userId: user.userId },
      order: { dateAdded: 'DESC', favoriteId: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return paginate(rows, total, page, limit);
  }

  async create(dto: CreateFavoriteDto, user: AuthUser) {
    if (!(await this.destinations.exists({ where: { destinationId: dto.destinationId } }))) {
      throw new NotFoundException({
        message: 'Destination not found.',
        errors: [`No destination exists with ID ${dto.destinationId}.`],
      });
    }
    const duplicate = await this.favorites.exists({
      where: { userId: user.userId, destinationId: dto.destinationId },
    });
    if (duplicate) {
      throw new ConflictException({
        message: 'Destination is already in your favorites.',
        errors: [`User ${user.userId} already saved destination ${dto.destinationId}.`],
      });
    }
    const saved = await this.favorites.save(
      this.favorites.create({ userId: user.userId, destinationId: dto.destinationId }),
    );
    return this.favorites.findOne({ where: { favoriteId: saved.favoriteId } });
  }

  async remove(id: number, user: AuthUser) {
    const favorite = await this.favorites.findOne({ where: { favoriteId: id } });
    if (!favorite) {
      throw new NotFoundException({
        message: 'Favorite not found.',
        errors: [`No favorite exists with ID ${id}.`],
      });
    }
    if (favorite.userId !== user.userId) {
      throw new ForbiddenException({
        message: 'Access denied.',
        errors: ['You can only remove your own favorites.'],
      });
    }
    await this.favorites.remove(favorite);
  }
}
