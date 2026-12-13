import { MicroserviceOptions } from "@nestjs/microservices";
import { kafkaOptions } from "./kafka/kafka.config.js";
import { ConfigService } from "@nestjs/config";
import { AppModule } from "./app.module.js";
import { NestFactory } from "@nestjs/core";
import { Logger } from "@nestjs/common";

async function bootstrap() {

  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  app.connectMicroservice<MicroserviceOptions>(kafkaOptions(config));

  await app.startAllMicroservices();

  Logger.log("Notifications Services Is Listening To Kafka...");

};

bootstrap();