import { MigrationInterface, QueryRunner } from 'typeorm';

export class Step2SeedUsers1772068716632 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "user"(firstname, lastname, patronymic, birthday, address, email, info)
      VALUES
      ('Ivan', 'Petrenko', 'Ivanovych', '2004-01-10', '{"city":"Dnipro","street":"Naberezhna Peremohy 1"}', 'ivan@example.com', 'test user 1'),
      ('Olha', 'Shevchenko', 'Petrivna', '2003-05-22', '{"city":"Kyiv","street":"Parkova 5"}', 'olha@example.com', 'test user 2'),
      ('Taras', 'Koval', 'Andriyovych', '2004-11-03', '{"city":"Lviv","street":"Shevchenka 12"}', 'taras@example.com', 'test user 3');
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Відкат записів, які ми додали
    await queryRunner.query(`
      DELETE FROM "user"
      WHERE email IN ('ivan@example.com', 'olha@example.com', 'taras@example.com');
    `);
  }
}
