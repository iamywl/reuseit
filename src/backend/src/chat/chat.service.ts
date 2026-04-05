import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ChatRoom } from './schemas/chat-room.schema';
import { Message, MessageType } from './schemas/message.schema';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(ChatRoom.name) private readonly chatRoomModel: Model<ChatRoom>,
    @InjectModel(Message.name) private readonly messageModel: Model<Message>,
  ) {}

  async getRooms(userId: string) {
    const rooms = await this.chatRoomModel
      .find({ participants: userId })
      .sort({ lastMessageAt: -1 })
      .exec();
    return rooms;
  }

  async getOrCreateRoom(productId: string, participants: string[]): Promise<ChatRoom> {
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

  async getMessages(roomId: string, page: number = 1, limit: number = 50) {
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

  async createMessage(
    roomId: string,
    senderId: string,
    content: string,
    type: MessageType = MessageType.TEXT,
  ): Promise<Message> {
    const room = await this.chatRoomModel.findById(roomId);
    if (!room) {
      throw new NotFoundException('Chat room not found');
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

  async markAsRead(roomId: string, userId: string): Promise<void> {
    await this.messageModel.updateMany(
      { roomId, senderId: { $ne: userId }, isRead: false },
      { isRead: true },
    );
  }

  async getRoomById(roomId: string): Promise<ChatRoom> {
    const room = await this.chatRoomModel.findById(roomId);
    if (!room) {
      throw new NotFoundException('Chat room not found');
    }
    return room;
  }
}
