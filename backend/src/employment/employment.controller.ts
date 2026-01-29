import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { EmploymentService } from './employment.service';
import { Vacancy } from './entities/vacancy.entity';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('api/employment')
export class EmploymentController {
  constructor(private readonly employmentService: EmploymentService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() model: Vacancy) {
    return this.employmentService.create(model);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return this.employmentService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employmentService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() model: Vacancy) {
    return this.employmentService.update(+id, model);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.employmentService.remove(+id);
  }
}
