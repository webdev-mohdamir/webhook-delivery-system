import { IsString, IsUrl, IsObject, IsNotEmpty } from 'class-validator';

export class DeliverWebhookDto {
    @IsUrl()
    @IsNotEmpty()
    url!: string;

    @IsObject()
    @IsNotEmpty()
    payload!: {
        event: string;
        data: any;
    };
}