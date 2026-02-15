import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Carousel } from 'src/model/Carousel';
import { SimplePost } from 'src/simplepost/entities/SimplePost.entity';
import { start1702768481014 } from './migrations/1702768481014-start';
import { User } from 'src/users/User.entity';
import { FirebaseDevice } from 'src/firebase/entities/firebase.entity';

const env = process.env.ENV;

const entities = [Carousel, User, SimplePost, FirebaseDevice];

const configSQLite: TypeOrmModuleOptions = {
  type: 'sqlite',
  database: process.env.DATABASE,
  entities: entities,
  synchronize: false,
  migrations: [start1702768481014],
};
const configMYSql: TypeOrmModuleOptions = {
  type: 'mysql',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_DATABASE,
  entities: entities,
  synchronize: false,
  migrations: [start1702768481014]
};


export const Database = TypeOrmModule.forRoot(env == 'Development' ? configSQLite : configMYSql);
export default Database;
