import { KafkaOptions, Transport } from "@nestjs/microservices";
import { ConfigService } from "@nestjs/config";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export const KAFKA_SERVICE = "KAFKA_SERVICE";

export const kafkaOptions = (config: ConfigService): KafkaOptions => ({
    transport: Transport.KAFKA,
    options: {
        client: {
            clientId: config.getOrThrow<string>("KAFKA_CLIENT_ID"),
            brokers: [config.getOrThrow<string>("KAFKA_BOOTSTRAP_SERVERS")],
            connectionTimeout: 30000,
            requestTimeout: 60000,
            retry: {
                retries: 10
            },
            ssl: {
                ca: [
                    readFileSync(
                        resolve(process.cwd(), config.getOrThrow<string>("KAFKA_CA_CERT")),
                        "utf-8"
                    )
                ]
            },
            sasl: {
                mechanism: "plain",
                username: config.getOrThrow<string>("KAFKA_USERNAME"),
                password: config.getOrThrow<string>("KAFKA_PASSWORD")
            }
        },
        consumer: {
            groupId: config.getOrThrow<string>("KAFKA_GROUP_ID"),
            sessionTimeout: 45000,
            heartbeatInterval: 3000
        }
    }
});