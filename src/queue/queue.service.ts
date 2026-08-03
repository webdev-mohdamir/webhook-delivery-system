import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';

@Injectable()
export class QueueService {
    constructor(@InjectQueue('webhook-delivery') private webhookDeliveryQueue: Queue) {}

    async addJob(jobName: string, data: any) {
        const job = await this.webhookDeliveryQueue.add(jobName, data, {
            attempts: 3,
            backoff: {
                type: 'exponential',
                delay: 1000,
            },
        });

        return job;
    }
}
