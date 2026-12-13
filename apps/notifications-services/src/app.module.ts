import { NotificationsModule } from "./notifications/notifications.module.js";
import { KafkaModule } from "./kafka/kafka.module.js";
import { ConfigModule } from "@nestjs/config";
import { Module } from "@nestjs/common";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    KafkaModule,
    NotificationsModule
  ]
})
export class AppModule { };