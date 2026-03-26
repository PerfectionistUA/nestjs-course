import { DataSource } from 'typeorm';
import { User } from '../entities/User';
import { Group } from '../entities/Group';
import { CreateUserDto, UpdateUserDto } from '../dtos/user.dto';
import { UserDao } from '../daos/user.dao';
import { GroupDao } from '../daos/group.dao';

export class UserRepository {
  private userDao: UserDao;
  private groupDao: GroupDao;

  constructor(private ds: DataSource) {
    this.userDao = new UserDao(ds);
    this.groupDao = new GroupDao(ds);
  }

  private userRepo() {
    return this.ds.getRepository(User);
  }

  private groupRepo() {
    return this.ds.getRepository(Group);
  }

  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [items, total] = await this.userDao.findAll(skip, limit);
    return { items, total, page, limit };
  }

  async findAllGroups() {
    return this.groupDao.findAllUniqueGroups();
  }

  async findById(id: number) {
    return this.userDao.findById(id);
  }

  async findByLastname(lastname: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [items, total] = await this.userDao.findByLastname(
      lastname,
      skip,
      limit,
    );
    return { items, total, page, limit };
  }

  async findUsersByGroupName(groupName: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const items = await this.groupRepo()
      .createQueryBuilder('g')
      .leftJoin(User, 'u', 'u.id = g.user_id')
      .select([
        'g.name AS group_name',
        'u.id AS user_id',
        'u.lastname AS lastname',
        'u.firstname AS firstname',
        'u.patronymic AS patronymic',
        'u.email AS email',
      ])
      .where('g.name = :name', { name: groupName })
      .orderBy('u.id', 'ASC')
      .offset(skip)
      .limit(limit)
      .getRawMany();

    const total = await this.groupRepo()
      .createQueryBuilder('g')
      .where('g.name = :name', { name: groupName })
      .getCount();

    return { items, total, page, limit };
  }

  async findUsersByGroupId(groupId: number, page = 1, limit = 10) {
    const g = await this.groupDao.findById(groupId);
    if (!g) return null;

    return this.findUsersByGroupName(g.name, page, limit);
  }

  async createUser(dto: CreateUserDto) {
    const exists = await this.userRepo().exists({
      where: { email: dto.email },
    });

    if (exists) {
      throw new Error('USER_EMAIL_ALREADY_EXISTS');
    }

    const user = this.userRepo().create({
      firstname: dto.firstname,
      lastname: dto.lastname,
      patronymic: dto.patronymic,
      birthday: dto.birthday,
      address: dto.address,
      email: dto.email,
      info: dto.info ?? null,
    });

    return this.userRepo().save(user);
  }

  async updateUser(id: number, dto: UpdateUserDto) {
    const user = await this.userRepo().findOne({
      where: { id },
    });

    if (!user) {
      return null;
    }

    if (dto.email && dto.email !== user.email) {
      const emailExists = await this.userRepo().exists({
        where: { email: dto.email },
      });

      if (emailExists) {
        throw new Error('USER_EMAIL_ALREADY_EXISTS');
      }
    }

    await this.userRepo().update(
      { id },
      {
        firstname: dto.firstname ?? user.firstname,
        lastname: dto.lastname ?? user.lastname,
        patronymic: dto.patronymic ?? user.patronymic,
        birthday: dto.birthday ?? user.birthday,
        address: dto.address ?? user.address,
        email: dto.email ?? user.email,
        info: dto.info ?? user.info,
      },
    );

    return this.userRepo().findOne({
      where: { id },
    });
  }
}
