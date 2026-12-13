import { OrdersController } from "./orders.controller.js";
import { Module } from "@nestjs/common";

@Module({
    controllers: [OrdersController]
})
export class OrdersModule { };