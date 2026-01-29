import { MigrationInterface, QueryRunner } from "typeorm";

export class Employment1745716439330 implements MigrationInterface {
    name = 'Employment1745716439330'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "company" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "IdUser" integer NOT NULL, "name" varchar NOT NULL, "whatsapp" integer NOT NULL)`);
        await queryRunner.query(`CREATE TABLE "vacancy" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar NOT NULL, "description" varchar NOT NULL, "location" varchar NOT NULL, "salary" integer NOT NULL, "company" varchar NOT NULL, "datePosted" datetime NOT NULL, "image" varchar NOT NULL)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "vacancy"`);
        await queryRunner.query(`DROP TABLE "company"`);
    }

}
