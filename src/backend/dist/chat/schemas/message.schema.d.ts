import { Document } from 'mongoose';
export declare enum MessageType {
    TEXT = "TEXT",
    IMAGE = "IMAGE",
    SYSTEM = "SYSTEM"
}
export declare class Message extends Document {
    roomId: string;
    senderId: string;
    content: string;
    type: MessageType;
    isRead: boolean;
}
export declare const MessageSchema: import("mongoose").Schema<Message, import("mongoose").Model<Message, any, any, any, Document<unknown, any, Message, any, {}> & Message & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Message, Document<unknown, {}, import("mongoose").FlatRecord<Message>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Message> & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
