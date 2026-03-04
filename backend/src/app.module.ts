import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import './utils/Environment';
import { Database } from './db/database.provider';
import { SimplepostModule } from './simplepost/simplepost.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/Users.module';
import { FirebaseModule } from './firebase/firebase.module';
import { DatabaseModule } from './database/database.module';

let importsArray = [Database, SimplepostModule, AuthModule, UsersModule, FirebaseModule, DatabaseModule];
if (process.env.Env == 'Production')
  importsArray.push(
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, process.env.DIR_STATIC),
    }),
  );

@Module({
  imports: importsArray,
})
export class AppModule {}
