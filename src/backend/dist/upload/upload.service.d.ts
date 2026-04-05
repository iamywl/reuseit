import { ConfigService } from '@nestjs/config';
export declare class UploadService {
    private readonly configService;
    private minioClient;
    private bucket;
    private endpoint;
    private port;
    constructor(configService: ConfigService);
    private ensureBucket;
    uploadFile(file: Express.Multer.File): Promise<string>;
    uploadMultipleFiles(files: Express.Multer.File[]): Promise<string[]>;
}
