import { User } from "./../../../users/User.entity";
import { Column, Entity, JoinTable, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Company {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    IdUser: number;

    @JoinTable({ name: "IdUser" })
    @OneToOne(() => User)
    user: User;

    @Column()
    name: string;

    @Column()
    whatsapp: number;

}
