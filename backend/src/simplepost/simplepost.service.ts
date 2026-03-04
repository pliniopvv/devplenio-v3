import { Injectable } from '@nestjs/common';
import { CreateSimplepostDto } from './dto/create-simplepost.dto';
import { UpdateSimplepostDto } from './dto/update-simplepost.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { SimplePost } from 'src/simplepost/entities/SimplePost.entity';
import { OrderedBulkOperation, Repository } from 'typeorm';

@Injectable()
export class SimplepostService {

  constructor(
    @InjectRepository(SimplePost)
    private simplePostRepository: Repository<SimplePost>,
  ) {
  }

  create(createSimplepostDto: CreateSimplepostDto) {
    createSimplepostDto.create_at = new Date();
    createSimplepostDto.update_at = new Date();
    return this.simplePostRepository.save(createSimplepostDto);
  }

  findAll() {
    return this.simplePostRepository.find();
  }

  pagined(size, page) {
    return this.simplePostRepository.findAndCount({
      skip: size * (page - 1),
      take: page,
      order: {
        create_at: 'DESC'
      }
    });
  }

  findOne(id: number) {
    return this.simplePostRepository.findOne({ where: { id } });
  }

  update(id: number, updateSimplepostDto: UpdateSimplepostDto) {
    return this.simplePostRepository.update({ id }, updateSimplepostDto);
  }

  remove(id: number) {
    return this.simplePostRepository.delete({ id });
  }
}
