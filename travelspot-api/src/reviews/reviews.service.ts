import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { Destination } from '../destinations/entities/destination.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { QueryReviewsDto } from './dto/query-reviews.dto';
import { AuthUser } from '../auth/decorators/current-user.decorator';
import { UserRole } from '../common/user-role.enum';
import { paginate } from '../common/paginate';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review) private readonly reviews: Repository<Review>,
    @InjectRepository(Destination) private readonly destinations: Repository<Destination>,
  ) {}

  async findAll(query: QueryReviewsDto) {
    const { page, limit, destinationId, userId } = query;
    const where: Record<string, number> = {};
    if (destinationId) where.destinationId = destinationId;
    if (userId) where.userId = userId;
    const [rows, total] = await this.reviews.findAndCount({
      where,
      order: { reviewDate: 'DESC', reviewId: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return paginate(rows, total, page, limit);
  }

  async create(dto: CreateReviewDto, user: AuthUser) {
    if (!(await this.destinations.exists({ where: { destinationId: dto.destinationId } }))) {
      throw new NotFoundException({
        message: 'Destination not found.',
        errors: [`No destination exists with ID ${dto.destinationId}.`],
      });
    }
    const review = this.reviews.create({
      userId: user.userId,
      destinationId: dto.destinationId,
      rating: dto.rating,
      comment: dto.comment ?? null,
    });
    const saved = await this.reviews.save(review);
    return this.getOrFail(saved.reviewId);
  }

  async update(id: number, dto: UpdateReviewDto, user: AuthUser) {
    const review = await this.getOrFail(id);
    if (review.userId !== user.userId) {
      throw new ForbiddenException({
        message: 'Access denied.',
        errors: ['You can only edit your own review.'],
      });
    }
    if (dto.rating !== undefined) review.rating = dto.rating;
    if (dto.comment !== undefined) review.comment = dto.comment;
    await this.reviews.save(review);
    return this.getOrFail(id);
  }

  async remove(id: number, user: AuthUser) {
    const review = await this.getOrFail(id);
    if (user.userRole !== UserRole.ADMIN && review.userId !== user.userId) {
      throw new ForbiddenException({
        message: 'Access denied.',
        errors: ['You can only delete your own review.'],
      });
    }
    await this.reviews.remove(review);
  }

  private async getOrFail(id: number) {
    const review = await this.reviews.findOne({ where: { reviewId: id } });
    if (!review) {
      throw new NotFoundException({
        message: 'Review not found.',
        errors: [`No review exists with ID ${id}.`],
      });
    }
    return review;
  }
}
