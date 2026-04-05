import { Document } from 'mongoose';
export declare class ChatRoom extends Document {
    productId: string;
    participants: string[];
    lastMessage: string;
    lastMessageAt: Date;
}
export declare const ChatRoomSchema: import("mongoose").Schema<ChatRoom, import("mongoose").Model<ChatRoom, any, any, any, Document<unknown, any, ChatRoom, any, {}> & ChatRoom & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ChatRoom, Document<unknown, {}, import("mongoose").FlatRecord<ChatRoom>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<ChatRoom> & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
