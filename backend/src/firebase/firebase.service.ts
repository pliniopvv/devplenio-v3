import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FirebaseDevice } from './entities/firebase.entity';
import { Repository } from 'typeorm';
import * as admin from 'firebase-admin';
import * as fs from 'fs';

@Injectable()
export class FirebaseService {
  private messaging: admin.messaging.Messaging;

  constructor(
    @InjectRepository(FirebaseDevice) private readonly repository: Repository<FirebaseDevice>,
  ) {

    try {
      const serviceAccount = JSON.parse(
        fs.readFileSync('src/firebase/devplenio-notifications-firebase-adminsdk-fbsvc-b52d35393e.json', 'utf8')
      )
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      });
      this.messaging = admin.messaging();
    } catch (error) {
      console.error('Erro ao inicializar o Firebase Admin SDK:', error);
    }

  }

  async sendNotification(token: string, title: string, body: string) {
    const message = {
      notification: {
        title: title,
        body: body,
      },
      token: token,
    };
    try {
      const response = await this.messaging.send(message);
      console.log('Notificação enviada com sucesso:', response);
      return response;
    } catch (error) {
      console.error('Erro ao enviar notificação:', error);
    }
  }

  create(createFirebaseDto: FirebaseDevice) {
    return this.repository.save(createFirebaseDto);
  }

  findAll() {
    return this.repository.find();
  }

  findOne(id: number) {
    return this.repository.findOneBy({ id });
  }

  update(id: number, updateFirebaseDto: FirebaseDevice) {
    return this.repository.update(id, updateFirebaseDto);
  }

  remove(id: number) {
    return this.repository.delete(id);
  }
}
