import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Vacancy } from './entities/vacancy.entity';

@Injectable()
export class EmploymentService {

  constructor(
    @InjectRepository(Vacancy)
    private readonly vacancy: Repository<Vacancy>,
  ) { }

  create(model: Vacancy) {
    return 'This action adds a new employment';
  }

  findAll() {
    return `This action returns all employment`;
  }

  findOne(id: number) {
    return `This action returns a #${id} employment`;
  }

  update(id: number, model: Vacancy) {
    return `This action updates a #${id} employment`;
  }

  remove(id: number) {
    return `This action removes a #${id} employment`;
  }
}
