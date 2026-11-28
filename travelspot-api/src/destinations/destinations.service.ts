import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Destination } from './entities/destination.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateDestinationDto } from './dto/create-destination.dto';
import { UpdateDestinationDto } from './dto/update-destination.dto';
import { QueryDestinationsDto } from './dto/query-destinations.dto';
import { paginate } from '../common/paginate';

@Injectable()
export class DestinationsService {
  constructor(
    @InjectRepository(Destination) private readonly destinations: Repository<Destination>,
    @InjectRepository(Category) private readonly categories: Repository<Category>,
  ) {}

  async findAll(query: QueryDestinationsDto) {
    const { page, limit, search, categoryId, sort } = query;
    const qb = this.destinations.createQueryBuilder('d');
    if (search) {
      qb.andWhere('(d.destinationName LIKE :kw OR d.address LIKE :kw)', { kw: `%${search}%` });
    }
    if (categoryId) {
      qb.andWhere('d.categoryId = :categoryId', { categoryId });
    }
    qb.orderBy('d.destinationName', sort.startsWith('-') ? 'DESC' : 'ASC')
      .addOrderBy('d.destinationId', 'ASC')
      .skip((page - 1) * limit)
      .take(limit);
    const [rows, total] = await qb.getManyAndCount();
    return paginate(rows, total, page, limit);
  }

  async findOne(id: number) {
    const destination = await this.destinations.findOne({ where: { destinationId: id } });
    if (!destination) {
      throw new NotFoundException({
        message: 'Destination not found.',
        errors: [`No destination exists with ID ${id}.`],
      });
    }
    return destination;
  }

  async create(dto: CreateDestinationDto, userId: number) {
    await this.ensureCategoryExists(dto.categoryId);
    const destination = this.destinations.create({ ...dto, userId });
    const saved = await this.destinations.save(destination);
    return this.findOne(saved.destinationId);
  }

  async update(id: number, dto: UpdateDestinationDto) {
    const destination = await this.findOne(id);
    if (dto.categoryId !== undefined) await this.ensureCategoryExists(dto.categoryId);
    Object.assign(destination, dto);
    await this.destinations.save(destination);
    return this.findOne(id);
  }

  async remove(id: number) {
    const destination = await this.findOne(id);
    await this.destinations.remove(destination);
  }

  private async ensureCategoryExists(categoryId: number) {
    if (!(await this.categories.exists({ where: { categoryId } }))) {
      throw new NotFoundException({
        message: 'Category not found.',
        errors: [`No category exists with ID ${categoryId}.`],
      });
    }
  }
}
