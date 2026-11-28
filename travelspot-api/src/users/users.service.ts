import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUsersDto } from './dto/query-users.dto';
import { UserRole } from '../common/user-role.enum';
import { AuthUser } from '../auth/decorators/current-user.decorator';
import { paginate } from '../common/paginate';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private readonly users: Repository<User>) {}

  toResponse(user: User) {
    return {
      userId: user.userId,
      fullName: user.fullName,
      email: user.email,
      userRole: user.userRole,
    };
  }

  async create(dto: CreateUserDto) {
    await this.ensureEmailAvailable(dto.email);
    const user = this.users.create({
      fullName: dto.fullName,
      email: dto.email,
      password: await bcrypt.hash(dto.password, 10),
      userRole: UserRole.TOURIST,
    });
    const saved = await this.users.save(user);
    return this.toResponse(saved);
  }

  async findAll(query: QueryUsersDto) {
    const { page, limit, userRole } = query;
    const [rows, total] = await this.users.findAndCount({
      where: userRole ? { userRole } : {},
      order: { userId: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return paginate(rows.map((u) => this.toResponse(u)), total, page, limit);
  }

  async findOne(id: number, requester: AuthUser) {
    if (requester.userRole !== UserRole.ADMIN && requester.userId !== id) {
      throw new ForbiddenException({
        message: 'Access denied.',
        errors: ['You can only view your own account.'],
      });
    }
    return this.toResponse(await this.getOrFail(id));
  }

  async update(id: number, dto: UpdateUserDto, requester: AuthUser) {
    if (requester.userId !== id) {
      throw new ForbiddenException({
        message: 'Access denied.',
        errors: ['You can only update your own account.'],
      });
    }
    const user = await this.getOrFail(id);
    if (dto.email && dto.email !== user.email) {
      await this.ensureEmailAvailable(dto.email);
      user.email = dto.email;
    }
    if (dto.fullName !== undefined) user.fullName = dto.fullName;
    if (dto.password) user.password = await bcrypt.hash(dto.password, 10);
    const saved = await this.users.save(user);
    return this.toResponse(saved);
  }

  async remove(id: number, requester: AuthUser) {
    const user = await this.getOrFail(id);
    if (user.userId === requester.userId) {
      throw new ForbiddenException({
        message: 'Access denied.',
        errors: ['Administrators cannot delete their own account.'],
      });
    }
    await this.users.remove(user);
  }

  private async getOrFail(id: number) {
    const user = await this.users.findOne({ where: { userId: id } });
    if (!user) {
      throw new NotFoundException({
        message: 'User not found.',
        errors: [`No user exists with ID ${id}.`],
      });
    }
    return user;
  }

  private async ensureEmailAvailable(email: string) {
    if (await this.users.exists({ where: { email } })) {
      throw new ConflictException({
        message: 'Email is already registered.',
        errors: [`An account with ${email} already exists.`],
      });
    }
  }
}
