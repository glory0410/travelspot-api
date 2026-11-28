import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../users/entities/user.entity';
import { Category } from '../categories/entities/category.entity';
import { Destination } from '../destinations/entities/destination.entity';
import { Review } from '../reviews/entities/review.entity';
import { Favorite } from '../favorites/entities/favorite.entity';
import { UserRole } from '../common/user-role.enum';
import {
  seedCategories,
  seedDestinations,
  seedFavorites,
  seedReviews,
  seedTourists,
} from './seed-data';

@Injectable()
export class DatabaseSeeder implements OnApplicationBootstrap {
  private readonly logger = new Logger('DatabaseSeeder');

  constructor(
    private readonly config: ConfigService,
    private readonly dataSource: DataSource,
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(Category) private readonly categories: Repository<Category>,
    @InjectRepository(Destination) private readonly destinations: Repository<Destination>,
    @InjectRepository(Review) private readonly reviews: Repository<Review>,
    @InjectRepository(Favorite) private readonly favorites: Repository<Favorite>,
  ) {}

  async onApplicationBootstrap() {
    await this.seedAdmin();
  }

  async run(fresh = false) {
    if (fresh) await this.clear();
    const admin = await this.seedAdmin();
    const users = await this.seedUsers();
    const categories = await this.seedCategoryRows();
    const destinations = await this.seedDestinationRows(categories, admin.userId);
    await this.seedReviewRows(users, destinations);
    await this.seedFavoriteRows(users, destinations);
    this.logger.log('Seeding complete.');
  }

  private async clear() {
    await this.dataSource.transaction(async (manager) => {
      await manager.query('SET FOREIGN_KEY_CHECKS = 0');
      for (const table of ['favorites', 'reviews', 'destinations', 'categories', 'users']) {
        await manager.query(`TRUNCATE TABLE \`${table}\``);
      }
      await manager.query('SET FOREIGN_KEY_CHECKS = 1');
    });
    this.logger.log('All tables cleared.');
  }

  private async seedAdmin() {
    const email = this.config.get<string>('ADMIN_EMAIL', 'juan@travelspot.com').toLowerCase();
    const existing = await this.users.findOne({ where: { email } });
    if (existing) return existing;
    const admin = await this.users.save(
      this.users.create({
        fullName: this.config.get<string>('ADMIN_FULLNAME', 'Juan Dela Cruz'),
        email,
        password: await bcrypt.hash(this.config.get<string>('ADMIN_PASSWORD', 'Admin12345'), 10),
        userRole: UserRole.ADMIN,
      }),
    );
    this.logger.log(`Admin account created: ${email}`);
    return admin;
  }

  private async seedUsers() {
    const map = new Map<string, User>();
    for (const t of seedTourists) {
      let user = await this.users.findOne({ where: { email: t.email } });
      if (!user) {
        user = await this.users.save(
          this.users.create({
            fullName: t.fullName,
            email: t.email,
            password: await bcrypt.hash(t.password, 10),
            userRole: UserRole.TOURIST,
          }),
        );
        this.logger.log(`Tourist created: ${t.email}`);
      }
      map.set(t.email, user);
    }
    return map;
  }

  private async seedCategoryRows() {
    const map = new Map<string, Category>();
    for (const c of seedCategories) {
      let category = await this.categories.findOne({ where: { categoryName: c.categoryName } });
      if (!category) {
        category = await this.categories.save(this.categories.create(c));
        this.logger.log(`Category created: ${c.categoryName}`);
      }
      map.set(c.categoryName, category);
    }
    return map;
  }

  private async seedDestinationRows(categories: Map<string, Category>, adminId: number) {
    const map = new Map<string, Destination>();
    for (const d of seedDestinations) {
      let destination = await this.destinations.findOne({ where: { destinationName: d.destinationName } });
      if (!destination) {
        const { category, ...fields } = d;
        destination = await this.destinations.save(
          this.destinations.create({
            ...fields,
            categoryId: categories.get(category).categoryId,
            userId: adminId,
          }),
        );
        this.logger.log(`Destination created: ${d.destinationName}`);
      }
      map.set(d.destinationName, destination);
    }
    return map;
  }

  private async seedReviewRows(users: Map<string, User>, destinations: Map<string, Destination>) {
    for (const r of seedReviews) {
      const userId = users.get(r.email).userId;
      const destinationId = destinations.get(r.destination).destinationId;
      if (await this.reviews.exists({ where: { userId, destinationId } })) continue;
      await this.reviews.save(this.reviews.create({ userId, destinationId, rating: r.rating, comment: r.comment }));
      this.logger.log(`Review created: ${r.email} on ${r.destination}`);
    }
  }

  private async seedFavoriteRows(users: Map<string, User>, destinations: Map<string, Destination>) {
    for (const f of seedFavorites) {
      const userId = users.get(f.email).userId;
      const destinationId = destinations.get(f.destination).destinationId;
      if (await this.favorites.exists({ where: { userId, destinationId } })) continue;
      await this.favorites.save(this.favorites.create({ userId, destinationId }));
      this.logger.log(`Favorite created: ${f.email} saved ${f.destination}`);
    }
  }
}
