import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateFirebase1771177738307 implements MigrationInterface {
    name = 'UpdateFirebase1771177738307'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_firebase_device" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "Token" varchar NOT NULL, "deviceName" varchar NOT NULL)`);
        await queryRunner.query(`INSERT INTO "temporary_firebase_device"("id", "Token") SELECT "id", "Token" FROM "firebase_device"`);
        await queryRunner.query(`DROP TABLE "firebase_device"`);
        await queryRunner.query(`ALTER TABLE "temporary_firebase_device" RENAME TO "firebase_device"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "firebase_device" RENAME TO "temporary_firebase_device"`);
        await queryRunner.query(`CREATE TABLE "firebase_device" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "Token" varchar NOT NULL)`);
        await queryRunner.query(`INSERT INTO "firebase_device"("id", "Token") SELECT "id", "Token" FROM "temporary_firebase_device"`);
        await queryRunner.query(`DROP TABLE "temporary_firebase_device"`);
    }

}
