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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const chat_service_1 = require("./chat.service");
const message_schema_1 = require("./schemas/message.schema");
const common_1 = require("@nestjs/common");
const ioredis_1 = require("ioredis");
let ChatGateway = class ChatGateway {
    constructor(chatService, redis) {
        this.chatService = chatService;
        this.redis = redis;
    }
    async handleConnection(client) {
        const userId = client.handshake.query.userId;
        if (userId) {
            await this.redis.sadd('online_users', userId);
            client.data.userId = userId;
        }
    }
    async handleDisconnect(client) {
        const userId = client.data.userId;
        if (userId) {
            await this.redis.srem('online_users', userId);
        }
    }
    async handleJoinRoom(client, data) {
        await client.join(data.roomId);
        return { event: 'joinedRoom', data: { roomId: data.roomId } };
    }
    async handleSendMessage(client, data) {
        const userId = client.data.userId;
        if (!userId)
            return;
        const message = await this.chatService.createMessage(data.roomId, userId, data.content, data.type || message_schema_1.MessageType.TEXT);
        this.server.to(data.roomId).emit('newMessage', message);
        return { event: 'messageSent', data: message };
    }
    async handleMarkAsRead(client, data) {
        const userId = client.data.userId;
        if (!userId)
            return;
        await this.chatService.markAsRead(data.roomId, userId);
        this.server.to(data.roomId).emit('messagesRead', { roomId: data.roomId, userId });
        return { event: 'markedAsRead', data: { roomId: data.roomId } };
    }
};
exports.ChatGateway = ChatGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], ChatGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('joinRoom'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleJoinRoom", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('sendMessage'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleSendMessage", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('markAsRead'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleMarkAsRead", null);
exports.ChatGateway = ChatGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: { origin: '*' },
        namespace: '/chat',
    }),
    __param(1, (0, common_1.Inject)('REDIS_CLIENT')),
    __metadata("design:paramtypes", [chat_service_1.ChatService,
        ioredis_1.default])
], ChatGateway);
//# sourceMappingURL=chat.gateway.js.map