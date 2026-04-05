"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const Minio = require("minio");
const uuid_1 = require("uuid");
let UploadService = class UploadService {
    constructor(configService) {
        this.configService = configService;
        this.endpoint = this.configService.get('MINIO_ENDPOINT', 'minio');
        this.port = this.configService.get('MINIO_PORT', 9000);
        this.bucket = this.configService.get('MINIO_BUCKET', 'reuseit-images');
        this.minioClient = new Minio.Client({
            endPoint: this.endpoint,
            port: this.port,
            useSSL: false,
            accessKey: this.configService.get('MINIO_ACCESS_KEY', 'minioadmin'),
            secretKey: this.configService.get('MINIO_SECRET_KEY', 'minioadmin123'),
        });
        this.ensureBucket();
    }
    async ensureBucket() {
        try {
            const exists = await this.minioClient.bucketExists(this.bucket);
            if (!exists) {
                await this.minioClient.makeBucket(this.bucket, 'us-east-1');
                const policy = {
                    Version: '2012-10-17',
                    Statement: [
                        {
                            Effect: 'Allow',
                            Principal: { AWS: ['*'] },
                            Action: ['s3:GetObject'],
                            Resource: [`arn:aws:s3:::${this.bucket}/*`],
                        },
                    ],
                };
                await this.minioClient.setBucketPolicy(this.bucket, JSON.stringify(policy));
            }
        }
        catch {
        }
    }
    async uploadFile(file) {
        const ext = file.originalname.split('.').pop() || 'jpg';
        const fileName = `${(0, uuid_1.v4)()}.${ext}`;
        const objectName = `uploads/${fileName}`;
        try {
            await this.minioClient.putObject(this.bucket, objectName, file.buffer, file.size, { 'Content-Type': file.mimetype });
            return `http://${this.endpoint}:${this.port}/${this.bucket}/${objectName}`;
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to upload file');
        }
    }
    async uploadMultipleFiles(files) {
        const urls = await Promise.all(files.map((file) => this.uploadFile(file)));
        return urls;
    }
};
exports.UploadService = UploadService;
exports.UploadService = UploadService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], UploadService);
//# sourceMappingURL=upload.service.js.map