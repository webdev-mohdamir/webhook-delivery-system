import { Body, Controller, Post } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';
import { DeliverWebhookDto } from './dto/deliver-webhook.dto';

@Controller('webhooks')
export class WebhooksController {
    constructor(private readonly webhooksService: WebhooksService) {}

    @Post("/deliver")
    async deliverWebhook(@Body() body: DeliverWebhookDto): Promise<any> {
        const job = await this.webhooksService.deliverWebhook(body);
        return {success: true, jobId: job.id};
    }
}
