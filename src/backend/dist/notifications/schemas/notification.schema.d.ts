import { Document } from 'mongoose';
export declare enum NotificationType {
    CHAT = "CHAT",
    TRADE = "TRADE",
    SYSTEM = "SYSTEM",
    PRICE_DROP = "PRICE_DROP"
}
export declare class Notification extends Document {
    userId: string;
    type: NotificationType;
    title: string;
    body: string;
    isRead: boolean;
    data: Record<string, unknown>;
}
export declare const NotificationSchema: import("mongoose").Schema<Notification, import("mongoose").Model<Notification, any, any, any, Document<unknown, any, Notification, any, {}> & Notification & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Notification, Document<unknown, {}, import("mongoose").FlatRecord<Notification>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Notification> & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
