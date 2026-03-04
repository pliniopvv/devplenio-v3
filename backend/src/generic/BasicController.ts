import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import type { IGenericService } from './IGenericService';

@Controller()
export class BasicController<T> {
  constructor(private readonly service: IGenericService<T>) {}

  @Post()
  create(@Body() createSimplepostDto: T) {
    return this.service.create(createSimplepostDto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOneById(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() u: T) {
    return this.service.update(+id, u);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
