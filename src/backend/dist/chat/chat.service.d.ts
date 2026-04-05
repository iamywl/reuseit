import { Model } from 'mongoose';
import { ChatRoom } from './schemas/chat-room.schema';
import { Message, MessageType } from './schemas/message.schema';
export declare class ChatService {
    private readonly chatRoomModel;
    private readonly messageModel;
    constructor(chatRoomModel: Model<ChatRoom>, messageModel: Model<Message>);
    getRooms(userId: string): Promise<(import("mongoose").Document<unknown, {}, ChatRoom, {}, {}> & ChatRoom & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getOrCreateRoom(productId: string, participants: string[]): Promise<ChatRoom>;
    getMessages(roomId: string, page?: number, limit?: number): Promise<{
        messages: (import("mongoose").Document<unknown, {}, Message, {}, {}> & Message & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    createMessage(roomId: string, senderId: string, content: string, type?: MessageType): Promise<Message>;
    markAsRead(roomId: string, userId: string): Promise<void>;
    getRoomById(roomId: string): Promise<ChatRoom>;
}
