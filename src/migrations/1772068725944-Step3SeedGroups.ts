import { MigrationInterface, QueryRunner } from 'typeorm';

export class Step3SeedGroups1772068725944 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Прив'язуємо групи до користувачів через email
    await queryRunner.query(`
      INSERT INTO "group"(user_id, name)
      SELECT id, 'SE-21' FROM "user" WHERE email = 'ivan@example.com';
    `);

    await queryRunner.query(`
      INSERT INTO "group"(user_id, name)
      SELECT id, 'SE-22' FROM "user" WHERE email = 'olha@example.com';
    `);

    await queryRunner.query(`
      INSERT INTO "group"(user_id, name)
      SELECT id, 'SE-21' FROM "user" WHERE email = 'taras@example.com';
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Видаляємо групи, які додали
    await queryRunner.query(`
      DELETE FROM "group"
      WHERE name IN ('SE-21', 'SE-22');
    `);
  }
}
