import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Carousel } from 'src/model/Carousel';
import { SimplePost } from 'src/simplepost/entities/SimplePost.entity';
import { start1702768481014 } from './migrations/1702768481014-start';
import { User } from 'src/users/User.entity';
import { FirebaseDevice } from 'src/firebase/entities/firebase.entity';
import { Employment1745716439330 } from './migrations/1745716439330-employment';
import { FirebaseDevice1769292102981 } from './migrations/1769292102981-firebaseDevice';
import { UpdateFirebase1771177738307 } from './migrations/1771177738307-updateFirebase';
import { Company } from 'src/employment/company/entities/company.entity';
import { Vacancy } from 'src/employment/entities/vacancy.entity';

const env = process.env.ENV;

export const entities = [Carousel, User, SimplePost, Company, Vacancy, FirebaseDevice];
export const migrations = [
    start1702768481014,
    Employment1745716439330,
    FirebaseDevice1769292102981,
    UpdateFirebase1771177738307
]

const configSQLite: TypeOrmModuleOptions = {
  type: 'sqlite',
  database: process.env.DATABASE,
  entities: entities,
  synchronize: false,
  migrations:migrations,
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
  migrations:migrations,
};


export const Database = TypeOrmModule.forRoot(env == 'Development' ? configSQLite : configMYSql);
export default Database;
