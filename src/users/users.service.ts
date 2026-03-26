import { Injectable } from '@nestjs/common';
import { AppDataSource } from '../config/data-source';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UsersService {
  private repo = new UserRepository(AppDataSource);

  findAll(page = 1, limit = 10) {
    return this.repo.findAll(page, limit);
  }

  findById(id: number) {
    return this.repo.findById(id);
  }

  findByLastname(lastname: string, page = 1, limit = 10) {
    return this.repo.findByLastname(lastname, page, limit);
  }
}
