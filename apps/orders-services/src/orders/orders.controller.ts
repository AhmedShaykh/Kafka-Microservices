import { ClientKafka, EventPattern, Payload } from "@nestjs/microservices";
import { KAFKA_SERVICE } from "../kafka/kafka.config.js";
import { Controller, Inject } from "@nestjs/common";

@Controller()
export class OrdersController {

    constructor(@Inject(KAFKA_SERVICE) private readonly kafkaClient: ClientKafka) { };

    @EventPattern("order-created")
    handleOrderCreated(@Payload() order: any) {

        console.log("[Order-Service]: Received New Order:", order);

        this.kafkaClient.emit("process-payment", order);

    };

};