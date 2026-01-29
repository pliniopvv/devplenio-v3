import { MigrationInterface, QueryRunner } from "typeorm";

export class FirebaseDevice1769292102981 implements MigrationInterface {
    name = 'FirebaseDevice1769292102981'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "firebase_device" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "Token" varchar NOT NULL)`);
        await queryRunner.query(`CREATE TABLE "temporary_user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar NOT NULL, "password" varchar NOT NULL, "create_at" datetime NOT NULL DEFAULT (CURRENT_TIMESTAMP), "update_at" datetime NOT NULL DEFAULT (CURRENT_TIMESTAMP), "role" varchar NOT NULL, CONSTRAINT "UQ_78a916df40e02a9deb1c4b75edb" UNIQUE ("username"))`);
        await queryRunner.query(`INSERT INTO "temporary_user"("id", "username", "password", "create_at", "update_at") SELECT "id", "username", "password", "create_at", "update_at" FROM "user"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`ALTER TABLE "temporary_user" RENAME TO "user"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME TO "temporary_user"`);
        await queryRunner.query(`CREATE TABLE "user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar NOT NULL, "password" varchar NOT NULL, "create_at" datetime NOT NULL DEFAULT (CURRENT_TIMESTAMP), "update_at" datetime NOT NULL DEFAULT (CURRENT_TIMESTAMP), CONSTRAINT "UQ_78a916df40e02a9deb1c4b75edb" UNIQUE ("username"))`);
        await queryRunner.query(`INSERT INTO "user"("id", "username", "password", "create_at", "update_at") SELECT "id", "username", "password", "create_at", "update_at" FROM "temporary_user"`);
        await queryRunner.query(`DROP TABLE "temporary_user"`);
        await queryRunner.query(`DROP TABLE "firebase_device"`);
    }

}
