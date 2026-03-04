import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { SimplepostService } from './simplepost.service';
import { CreateSimplepostDto } from './dto/create-simplepost.dto';
import { UpdateSimplepostDto } from './dto/update-simplepost.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('simplepost')
export class SimplepostController {
  constructor(private readonly simplepostService: SimplepostService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createSimplepostDto: CreateSimplepostDto) {
    return this.simplepostService.create(createSimplepostDto);
  }

  @Get()
  findAll() {
    return this.simplepostService.findAll();
  }

  @Get('pagined')
  findPagined(@Param('size') size = 10, @Param('page') page = 1) {
    return this.simplepostService.pagined(size, page)
      .then(([data, total]) => {
        return {
          data,
          total,
          page,
          lastPage: Math.ceil(total / size)
        }
      });
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.simplepostService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSimplepostDto: UpdateSimplepostDto) {
    return this.simplepostService.update(+id, updateSimplepostDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.simplepostService.remove(+id);
  }
}
