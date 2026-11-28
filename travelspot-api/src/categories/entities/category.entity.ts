import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Destination } from '../../destinations/entities/destination.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn({ name: 'category_id' })
  categoryId: number;

  @Column({ name: 'category_name', length: 100, unique: true })
  categoryName: string;

  @Column({ name: 'category_description', type: 'text', nullable: true })
  categoryDescription: string;

  @OneToMany(() => Destination, (destination) => destination.category)
  destinations: Destination[];
}
