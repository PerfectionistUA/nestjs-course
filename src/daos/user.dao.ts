import { DataSource, Repository } from 'typeorm';
import { User } from '../entities/User';

export class UserDao {
  private repo: Repository<User>;

  constructor(private ds: DataSource) {
    this.repo = this.ds.getRepository(User);
  }

  async findAll(skip = 0, take = 10) {
    return this.repo.findAndCount({
      order: { id: 'ASC' },
      skip,
      take,
    });
  }

  async findById(id: number) {
    return this.repo.findOne({
      where: { id },
    });
  }

  async findByLastname(lastname: string, skip = 0, take = 10) {
    return this.repo.findAndCount({
      where: { lastname },
      order: { id: 'ASC' },
      skip,
      take,
    });
  }
}
