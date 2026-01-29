import { Injectable } from '@nestjs/common';
import { FindManyOptions, FindOptionsWhere, Repository } from 'typeorm';
import { Company } from './entities/company.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class CompanyService {

  constructor(
    @InjectRepository(Company)
    private readonly repository: Repository<Company>
  ) { }

  async findByIdUser(id: number) {
    return await this.repository.find({ where: { IdUser: id } });
  }

  async create(model: Company) {
    return await this.repository.save(model);
  }

  async findAll() {
    return await this.repository.find();
  }

  async findOne(id: number) {
    return await this.repository.find({ where: id } as FindManyOptions<Company>);
  }

  async update(id: number, model: Company) {
    model.id = id;
    return await this.repository.save(model);
  }

  async remove(id: number) {
    return await this.repository.delete(id);
  }
}
