import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Vacancy {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column()
    location: string;

    @Column()
    salary: number;

    @Column()
    company: string;

    @Column()
    datePosted: Date;

    @Column()
    image: string;

}