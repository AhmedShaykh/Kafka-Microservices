import { KAFKA_SERVICE, kafkaOptions } from "./kafka.config.js";
import { ClientsModule } from "@nestjs/microservices";
import { Global, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Global()
@Module({
    imports: [
        ClientsModule.registerAsync([
            {
                name: KAFKA_SERVICE,
                inject: [ConfigService],
                useFactory: (config: ConfigService) => kafkaOptions(config)
            }
        ])
    ],
    exports: [ClientsModule]
})
export class KafkaModule { };