import { Injectable } from '@nestjs/common';
import { AppDataSource } from '../config/data-source';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class GroupsService {
  private repo = new UserRepository(AppDataSource);

  findAllGroups() {
    return this.repo.findAllGroups();
  }

  findUsersByGroupId(id: number, page = 1, limit = 10) {
    return this.repo.findUsersByGroupId(id, page, limit);
  }

  findUsersByGroupName(name: string, page = 1, limit = 10) {
    return this.repo.findUsersByGroupName(name, page, limit);
  }
}
