import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { FirebaseService } from './firebase.service';
import { FirebaseDevice } from './entities/firebase.entity';

@Controller('firebase')
export class FirebaseController {
  constructor(private readonly firebaseService: FirebaseService) { }

  @Post('register-token')
  create(@Body() createFirebaseDto: FirebaseDevice) {
    return this.firebaseService.create(createFirebaseDto);
  }

  @Get()
  findAll() {
    return this.firebaseService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.firebaseService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFirebaseDto: FirebaseDevice) {
    return this.firebaseService.update(+id, updateFirebaseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.firebaseService.remove(+id);
  }

  @Post('send-notification')
  sendNotification(@Body() notificationData: any) {
    return this.firebaseService.sendNotification(notificationData);
  }
}
