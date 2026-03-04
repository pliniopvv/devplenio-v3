import { Module } from '@nestjs/common';
import { SimplepostService } from './simplepost.service';
import { SimplepostController } from './simplepost.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SimplePost } from 'src/simplepost/entities/SimplePost.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SimplePost])],
  controllers: [SimplepostController],
  providers: [SimplepostService],
})
export class SimplepostModule {}
