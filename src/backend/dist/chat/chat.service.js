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
exports.ChatService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const chat_room_schema_1 = require("./schemas/chat-room.schema");
const message_schema_1 = require("./schemas/message.schema");
let ChatService = class ChatService {
    constructor(chatRoomModel, messageModel) {
        this.chatRoomModel = chatRoomModel;
        this.messageModel = messageModel;
    }
    async getRooms(userId) {
        const rooms = await this.chatRoomModel
            .find({ participants: userId })
            .sort({ lastMessageAt: -1 })
            .exec();
        return rooms;
    }
    async getOrCreateRoom(productId, participants) {
        const sortedParticipants = [...participants].sort();
        let room = await this.chatRoomModel.findOne({
            productId,
            participants: { $all: sortedParticipants, $size: 2 },
        });
        if (!room) {
            room = await this.chatRoomModel.create({
                productId,
                participants: sortedParticipants,
                lastMessageAt: new Date(),
            });
        }
        return room;
    }
    async getMessages(roomId, page = 1, limit = 50) {
        const total = await this.messageModel.countDocuments({ roomId });
        const messages = await this.messageModel
            .find({ roomId })
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .exec();
        return {
            messages: messages.reverse(),
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }
    async createMessage(roomId, senderId, content, type = message_schema_1.MessageType.TEXT) {
        const room = await this.chatRoomModel.findById(roomId);
        if (!room) {
            throw new common_1.NotFoundException('Chat room not found');
        }
        const message = await this.messageModel.create({
            roomId,
            senderId,
            content,
            type,
        });
        await this.chatRoomModel.findByIdAndUpdate(roomId, {
            lastMessage: content,
            lastMessageAt: new Date(),
        });
        return message;
    }
    async markAsRead(roomId, userId) {
        await this.messageModel.updateMany({ roomId, senderId: { $ne: userId }, isRead: false }, { isRead: true });
    }
    async getRoomById(roomId) {
        const room = await this.chatRoomModel.findById(roomId);
        if (!room) {
            throw new common_1.NotFoundException('Chat room not found');
        }
        return room;
    }
};
exports.ChatService = ChatService;
exports.ChatService = ChatService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(chat_room_schema_1.ChatRoom.name)),
    __param(1, (0, mongoose_1.InjectModel)(message_schema_1.Message.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], ChatService);
//# sourceMappingURL=chat.service.js.map