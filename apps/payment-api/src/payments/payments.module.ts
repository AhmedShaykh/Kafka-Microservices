import { PaymentsController } from "./payments.controller.js";
import { Module } from "@nestjs/common";

@Module({
    controllers: [PaymentsController]
})
export class PaymentsModule { };