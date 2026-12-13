import { NotificationsController } from "./notifications.controller.js";
import { Module } from "@nestjs/common";

@Module({
    controllers: [NotificationsController]
})
export class NotificationsModule { };