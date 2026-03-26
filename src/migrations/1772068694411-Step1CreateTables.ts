import { MigrationInterface, QueryRunner } from 'typeorm';

export class Step1CreateTables1772068694411 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // 1) Таблиця "user"
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "user" (
        id BIGSERIAL PRIMARY KEY,
        firstname VARCHAR(50) NOT NULL,
        lastname VARCHAR(50) NOT NULL,
        patronymic VARCHAR(50) NOT NULL,
        birthday DATE NOT NULL,
        address JSONB NOT NULL,
        email VARCHAR(120) UNIQUE NOT NULL,
        info TEXT
      );
    `);

    // 2) Таблиця "group"
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "group" (
        id BIGSERIAL PRIMARY KEY,
        user_id BIGINT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
        name VARCHAR(50) NOT NULL
      );
    `);

    // індекс для швидкого пошуку студентів по групі
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_group_user_id ON "group"(user_id);
    `);

    // (опційно) індекс для пошуку по прізвищу
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_user_lastname ON "user"(lastname);
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Відкат у зворотному порядку (спочатку залежна таблиця)
    await queryRunner.query(`DROP INDEX IF EXISTS idx_group_user_id;`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_user_lastname;`);
    await queryRunner.query(`DROP TABLE IF EXISTS "group";`);
    await queryRunner.query(`DROP TABLE IF EXISTS "user";`);
  }
}
