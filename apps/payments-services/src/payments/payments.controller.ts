import { ClientKafka, EventPattern, Payload } from "@nestjs/microservices";
import { KAFKA_SERVICE } from "../kafka/kafka.config.js";
import { Controller, Inject } from "@nestjs/common";

@Controller()
export class PaymentsController {

    constructor(@Inject(KAFKA_SERVICE) private readonly kafkaClient: ClientKafka) { };

    @EventPattern("process-payment")
    processPayment(@Payload() data: any) {

        console.log("[Payment-Service]: Payment In Process", data);

        this.kafkaClient.emit("payment-succeed", data);

    };

};