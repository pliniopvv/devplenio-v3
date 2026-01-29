import { Module } from '@nestjs/common';
import { EmploymentService } from './employment.service';
import { EmploymentController } from './employment.controller';
import { CompanyController } from './company/company.controller';
import { CompanyModule } from './company/company.module';

@Module({
  controllers: [EmploymentController, CompanyController],
  providers: [EmploymentService],
  imports: [CompanyModule],
})
export class EmploymentModule { }
