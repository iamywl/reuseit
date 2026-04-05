import { ChatService } from './chat.service';
export declare class ChatController {
    private readonly chatService;
    constructor(chatService: ChatService);
    getRooms(userId: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/chat-room.schema").ChatRoom, {}, {}> & import("./schemas/chat-room.schema").ChatRoom & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getMessages(roomId: string, page?: number, limit?: number): Promise<{
        messages: (import("mongoose").Document<unknown, {}, import("./schemas/message.schema").Message, {}, {}> & import("./schemas/message.schema").Message & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        totalPages: number;
    }>;
}
