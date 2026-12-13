import { Inject, Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { ClientKafka } from "@nestjs/microservices";
import { KAFKA_SERVICE } from "./kafka.config.js";

@Injectable()
export class KafkaConnectionService implements OnModuleInit, OnModuleDestroy {

    private readonly logger = new Logger(KafkaConnectionService.name);

    constructor(@Inject(KAFKA_SERVICE) private readonly kafkaClient: ClientKafka) { };

    async onModuleInit() {

        try {

            await this.kafkaClient.connect();

            this.logger.log("Kafka Connected Successfully!");

        } catch (error) {

            this.logger.error("Kafka Connection Failed!", error);

            throw error;

        }

    };

    async onModuleDestroy() {

        await this.kafkaClient.close();

        this.logger.log("Kafka Connection Closed");

    };

};