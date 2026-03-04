import { User } from '../users/User.entity';
import { SimplePost } from '../simplepost/entities/SimplePost.entity';
import { Carousel } from './../model/Carousel';
import { Company } from './../employment/company/entities/company.entity';
import { Vacancy } from './../employment/entities/vacancy.entity';
import { FirebaseDevice } from './../firebase/entities/firebase.entity';
import { DataSource, DataSourceOptions, UpdateDateColumn } from "typeorm";
import { start1702768481014 } from "./migrations/1702768481014-start";
import "reflect-metadata";
import * as dotenv from 'dotenv';
import { Employment1745716439330 } from './migrations/1745716439330-employment';
import { FirebaseDevice1769292102981 } from './migrations/1769292102981-firebaseDevice';
import { UpdateFirebase1771177738307 } from './migrations/1771177738307-updateFirebase';
dotenv.config({ path: '.env.dev' });

const entities = [Carousel, User, SimplePost, Company, Vacancy, FirebaseDevice];

const configSQLite: DataSourceOptions = {
  type: 'sqlite',
  database: process.env.DATABASE,
  entities: entities,
  synchronize: false,
  migrations: [
    start1702768481014,
    Employment1745716439330,
    FirebaseDevice1769292102981,
    UpdateFirebase1771177738307
  ]
};

export const AppDataSource = new DataSource(configSQLite);

// npm run typeorm migration:run -- --dataSource "src/db/data-source.ts"

// npm run typeorm migration:generate -- src/db/migrations/alterPortfolio --dataSource "src/db/data-source.ts"