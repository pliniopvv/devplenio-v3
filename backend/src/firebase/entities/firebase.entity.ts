import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class FirebaseDevice {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    deviceName: string;

    @Column()
    token: string;
}
