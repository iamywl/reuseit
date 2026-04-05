import { Model } from 'mongoose';
import { Notification, NotificationType } from './schemas/notification.schema';
export declare class NotificationsService {
    private readonly notificationModel;
    constructor(notificationModel: Model<Notification>);
    create(data: {
        userId: string;
        type: NotificationType;
        title: string;
        body: string;
        data?: Record<string, unknown>;
    }): Promise<Notification>;
    findByUser(userId: string, page?: number, limit?: number): Promise<{
        notifications: (import("mongoose").Document<unknown, {}, Notification, {}, {}> & Notification & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        unreadCount: number;
        page: number;
        totalPages: number;
    }>;
    markAsRead(id: string, userId: string): Promise<Notification>;
    markAllAsRead(userId: string): Promise<{
        modifiedCount: number;
    }>;
}
