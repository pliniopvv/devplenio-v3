import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "simplepost" })
export class SimplePost {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column()
    initialDate: string;

    @Column()
    finalDate: string;

    @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    create_at: Date;

    @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    update_at: Date;
}