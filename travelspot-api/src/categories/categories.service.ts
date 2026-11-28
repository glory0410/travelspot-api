import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { Destination } from '../destinations/entities/destination.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { ReplaceCategoryDto } from './dto/replace-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private readonly categories: Repository<Category>,
    @InjectRepository(Destination) private readonly destinations: Repository<Destination>,
  ) {}

  findAll() {
    return this.categories.find({ order: { categoryId: 'ASC' } });
  }

  async findOne(id: number) {
    const category = await this.categories.findOne({ where: { categoryId: id } });
    if (!category) {
      throw new NotFoundException({
        message: 'Category not found.',
        errors: [`No category exists with ID ${id}.`],
      });
    }
    return category;
  }

  async create(dto: CreateCategoryDto) {
    await this.ensureNameAvailable(dto.categoryName);
    const category = this.categories.create({
      categoryName: dto.categoryName,
      categoryDescription: dto.categoryDescription ?? null,
    });
    const saved = await this.categories.save(category);
    return this.findOne(saved.categoryId);
  }

  async replace(id: number, dto: ReplaceCategoryDto) {
    const category = await this.findOne(id);
    await this.ensureNameAvailable(dto.categoryName, id);
    category.categoryName = dto.categoryName;
    category.categoryDescription = dto.categoryDescription;
    await this.categories.save(category);
    return this.findOne(id);
  }

  async remove(id: number) {
    const category = await this.findOne(id);
    const inUse = await this.destinations.count({ where: { categoryId: id } });
    if (inUse > 0) {
      throw new ConflictException({
        message: 'Category cannot be deleted.',
        errors: [`Category ${id} is still used by existing destinations.`],
      });
    }
    await this.categories.remove(category);
  }

  private async ensureNameAvailable(name: string, excludeId?: number) {
    const exists = await this.categories.exists({
      where: excludeId ? { categoryName: name, categoryId: Not(excludeId) } : { categoryName: name },
    });
    if (exists) {
      throw new ConflictException({
        message: 'Category already exists.',
        errors: [`A category named "${name}" already exists.`],
      });
    }
  }
}
