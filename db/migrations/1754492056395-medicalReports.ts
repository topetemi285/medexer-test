import { MigrationInterface, QueryRunner } from "typeorm";

export class MedicalReports1754492056395 implements MigrationInterface {
    name = 'MedicalReports1754492056395'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "medical" ("id" SERIAL NOT NULL, "summary" character varying NOT NULL, "content" text NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "userId" bigint, "appointmentId" integer, CONSTRAINT "PK_4913f3dc6b2237fdf737d64fae3" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "medical" ADD CONSTRAINT "FK_f3d22b5a3ecde90291752ab53a5" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "medical" ADD CONSTRAINT "FK_7beddd25e065d975a58724eb56e" FOREIGN KEY ("appointmentId") REFERENCES "appointment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "medical" DROP CONSTRAINT "FK_7beddd25e065d975a58724eb56e"`);
        await queryRunner.query(`ALTER TABLE "medical" DROP CONSTRAINT "FK_f3d22b5a3ecde90291752ab53a5"`);
        await queryRunner.query(`DROP TABLE "medical"`);
    }

}
