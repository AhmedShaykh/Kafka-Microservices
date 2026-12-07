import { readFileSync } from "node:fs";
import { Kafka } from "kafkajs";
import "dotenv/config";

const kafka = new Kafka({
    clientId: "create-topics",
    brokers: [process.env.KAFKA_BOOTSTRAP_SERVERS],
    ssl: { ca: [readFileSync(process.env.KAFKA_CA_CERT, "utf-8")] },
    sasl: {
        mechanism: "plain",
        username: process.env.KAFKA_USERNAME,
        password: process.env.KAFKA_PASSWORD
    }
});

const admin = kafka.admin();

await admin.connect();

await admin.createTopics({ // Create Kafka Topics In Aiven Cloud
    topics: [
        { topic: "order-created", numPartitions: 1 },
        { topic: "process-payment", numPartitions: 1 },
        { topic: "payment-succeed", numPartitions: 1 }
    ]
});

console.log(await admin.listTopics());

await admin.disconnect();