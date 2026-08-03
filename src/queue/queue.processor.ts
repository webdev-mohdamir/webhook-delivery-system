import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { DeliverWebhookDto } from "src/webhooks/dto/deliver-webhook.dto";

@Processor('webhook-delivery')
export class QueueProcessor extends WorkerHost {
    private readonly logger = new Logger(QueueProcessor.name);
  
    async process(job: Job): Promise<void> {
        this.logger.log(`Processing job ${job.id} of type ${job.name}`);
        this.logger.log(`Job data:`, job.data);

        switch (job.name) {
            case 'deliver-webhook':
                await this.handleDeliverWebhook(job.data);
                break;
            default:
                this.logger.warn(`No handler for job type: ${job.name}`);
        }

    }

    private async handleDeliverWebhook(data: DeliverWebhookDto): Promise<void> {
        const response = await fetch(data.url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data.payload),
        });

        if (!response.ok) {
            throw new Error(`Webhook delivery failed with status ${response.status}`);
        }

        this.logger.log(`Webhook delivered successfully to ${data.url}`);
    }

}