import { Injectable } from '@nestjs/common';

export interface IGenericService<T> {

  create(c: T): Promise<number>;

  findAll(): Promise<T[]>;

  findOneById(id: number): Promise<T>;

  update(id: number, u: T): Promise<boolean>;

  remove(id: number): Promise<boolean>;
}
