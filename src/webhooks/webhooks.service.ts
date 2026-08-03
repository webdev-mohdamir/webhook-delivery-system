import { Injectable } from '@nestjs/common';
import { QueueService } from 'src/queue/queue.service';
import { DeliverWebhookDto } from './dto/deliver-webhook.dto';
import { Job } from 'bullmq';

@Injectable()
export class WebhooksService {
    constructor(private readonly queueService: QueueService) {}

    async deliverWebhook(deliverWebhookDto: DeliverWebhookDto): Promise<Job> {
        const job = await this.queueService.addJob('deliver-webhook', deliverWebhookDto);
        return job;
    }
}
