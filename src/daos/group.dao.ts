import { DataSource, Repository } from 'typeorm';
import { Group } from '../entities/Group';

export class GroupDao {
  private repo: Repository<Group>;

  constructor(private ds: DataSource) {
    this.repo = this.ds.getRepository(Group);
  }

  async findAllUniqueGroups() {
    return this.repo
      .createQueryBuilder('g')
      .select('MIN(g.id)', 'id')
      .addSelect('g.name', 'name')
      .groupBy('g.name')
      .orderBy('g.name', 'ASC')
      .getRawMany();
  }

  async findById(id: number): Promise<Group | null> {
    return this.repo.findOne({
      where: { id },
    });
  }
}
