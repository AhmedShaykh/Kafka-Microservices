import { EventPattern, Payload } from "@nestjs/microservices";
import { Controller } from "@nestjs/common";

@Controller()
export class NotificationsController {

    @EventPattern("order-created")
    sendOrderCreatedNotification(@Payload() data: any) {

        console.log("[Notification Service] Sending Order Created Email", data);

    };

    @EventPattern("payment-succeed")
    sendPaymentSucceedNotification(@Payload() data: any) {

        console.log("[Notification Service] Payment Successful, Sending Notification", data);

    };

};