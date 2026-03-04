import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Carousel {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    imagem: string;

    @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    create_at: Date;

    @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    update_at: Date = new Date();
}