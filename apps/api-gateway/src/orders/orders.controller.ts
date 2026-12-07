import { Body, Controller, Inject, Post } from "@nestjs/common";
import { KAFKA_SERVICE } from "../kafka/kafka.config.js";
import { ClientKafka } from "@nestjs/microservices";

@Controller()
export class OrdersController {

    constructor(@Inject(KAFKA_SERVICE) private readonly kafkaClient: ClientKafka) { };

    @Post("order")
    createOrder(@Body() order: any) {

        this.kafkaClient.emit("order-created", order);

        return { message: "Order Sent To Kafka", order };

    };

};