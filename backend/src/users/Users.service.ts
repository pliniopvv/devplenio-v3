import { Injectable } from '@nestjs/common';
import { IGenericService } from 'src/generic/IGenericService';
import { User } from './User.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import md5 from 'md5';

@Injectable()
export class UsersService implements IGenericService<User> {
  constructor(
    @InjectRepository(User)
    private repository: Repository<User>,
  ) {}
  async create(c: User): Promise<number> {
    c.password = md5(c.password);
    await this.repository.save(c);
    console.log(c);
    return c.id;
  }
  async findAll(): Promise<User[]> {
    return await this.repository.find();
  }
  async update(id: number, u: User): Promise<boolean> {
    await this.repository.update({ id }, u);
    return true;
  }
  async remove(id: number): Promise<boolean> {
    await this.repository.delete({ id });
    return true;
  }
  async findOneById(id: number): Promise<User> {
    return await this.repository.findOne({ where: { id } });
  }
  async findOne(username: string): Promise<User> {
    return await this.repository.findOne({ where: { username } });
  }

  async findWithPass(username: string) {
    try {
      return this.repository
        .createQueryBuilder('user')
        .select(['user.id', 'user.username'])
        .addSelect('user.password')
        .where('user.username = :username', { username })
        .getOneOrFail();
    } catch (error) {
      return null;
    }
  }
}
