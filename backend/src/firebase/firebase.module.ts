import { Module } from '@nestjs/common';
import { FirebaseService } from './firebase.service';
import { FirebaseController } from './firebase.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FirebaseDevice } from './entities/firebase.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FirebaseDevice])],
  exports: [FirebaseService],
  controllers: [FirebaseController],
  providers: [FirebaseService],
})
export class FirebaseModule {}
