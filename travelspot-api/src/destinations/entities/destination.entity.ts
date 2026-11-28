import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Category } from '../../categories/entities/category.entity';
import { User } from '../../users/entities/user.entity';
import { Review } from '../../reviews/entities/review.entity';
import { Favorite } from '../../favorites/entities/favorite.entity';
import { DecimalTransformer } from '../../common/decimal.transformer';

@Entity('destinations')
export class Destination {
  @PrimaryGeneratedColumn({ name: 'destination_id' })
  destinationId: number;

  @Index()
  @Column({ name: 'destination_name', length: 150 })
  destinationName: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ length: 255 })
  address: string;

  @Column({ type: 'decimal', precision: 9, scale: 6, transformer: DecimalTransformer })
  latitude: number;

  @Column({ type: 'decimal', precision: 9, scale: 6, transformer: DecimalTransformer })
  longitude: number;

  @Column({ name: 'category_id' })
  categoryId: number;

  @Column({ name: 'user_id', nullable: true })
  userId: number;

  @CreateDateColumn({ name: 'created_at', select: false })
  createdAt: Date;

  @ManyToOne(() => Category, (category) => category.destinations, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @ManyToOne(() => User, (user) => user.destinations, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => Review, (review) => review.destination)
  reviews: Review[];

  @OneToMany(() => Favorite, (favorite) => favorite.destination)
  favorites: Favorite[];
}
