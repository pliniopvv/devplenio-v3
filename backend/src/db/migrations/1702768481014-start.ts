import {MigrationInterface, QueryRunner} from "typeorm";

export class start1702768481014 implements MigrationInterface {
    name = 'start1702768481014'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "carousel" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "imagem" varchar NOT NULL, "create_at" datetime NOT NULL DEFAULT (CURRENT_TIMESTAMP), "update_at" datetime NOT NULL DEFAULT (CURRENT_TIMESTAMP))`);
        await queryRunner.query(`CREATE TABLE "simplepost" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar NOT NULL, "description" varchar NOT NULL, "initialDate" varchar NOT NULL, "finalDate" varchar NOT NULL, "create_at" datetime NOT NULL DEFAULT (CURRENT_TIMESTAMP), "update_at" datetime NOT NULL DEFAULT (CURRENT_TIMESTAMP))`);
        await queryRunner.query(`CREATE TABLE "user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar NOT NULL, "password" varchar NOT NULL, "create_at" datetime NOT NULL DEFAULT (CURRENT_TIMESTAMP), "update_at" datetime NOT NULL DEFAULT (CURRENT_TIMESTAMP), CONSTRAINT "UQ_78a916df40e02a9deb1c4b75edb" UNIQUE ("username"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP TABLE "simplepost"`);
        await queryRunner.query(`DROP TABLE "carousel"`);
    }

}
