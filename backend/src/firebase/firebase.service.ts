import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FirebaseDevice } from './entities/firebase.entity';
import { Repository } from 'typeorm';
import admin from 'firebase-admin';

@Injectable()
export class FirebaseService {

  constructor(
    @InjectRepository(FirebaseDevice) private readonly repository: Repository<FirebaseDevice>,
  ) {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
    });
    // const message = {
    //   token: "TOKEN_DO_DISPOSITIVO",
    //   notification: { title: "Olá!", body: "Notificação enviada pelo servidor 🚀" }
    // };

    // admin.messaging()
    //   .send(message)
    //   .then((response) =>
    //     console.log("Mensagem enviada:", response))
    //   .catch((error) =>
    //     console.error("Erro:", error));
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

  sendNotification(notificationData: any) {
    const message = { topic: "promoções", notification: { title: "Oferta especial!", body: "Confira nossas promoções de hoje 🚀" } };
    admin.messaging().send(message)
      .then((response) => {
        console.log("Mensagem enviada para o tópico:", response);
      })
      .catch((error) => {
        console.error("Erro ao enviar:", error);
      });
    console.log('Sending notification with data:', notificationData);
    return { success: true, message: 'Notification sent' };
  }
}
