import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Destination } from '../../destinations/entities/destination.entity';

@Entity('favorites')
@Unique('uq_favorites_user_destination', ['userId', 'destinationId'])
export class Favorite {
  @PrimaryGeneratedColumn({ name: 'favorite_id' })
  favoriteId: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ name: 'destination_id' })
  destinationId: number;

  @CreateDateColumn({ name: 'date_added' })
  dateAdded: Date;

  @ManyToOne(() => User, (user) => user.favorites, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Destination, (destination) => destination.favorites, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'destination_id' })
  destination: Destination;
}
