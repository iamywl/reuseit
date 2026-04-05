import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    findAll(userId: string, page?: number, limit?: number): Promise<{
        notifications: (import("mongoose").Document<unknown, {}, import("./schemas/notification.schema").Notification, {}, {}> & import("./schemas/notification.schema").Notification & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        unreadCount: number;
        page: number;
        totalPages: number;
    }>;
    markAsRead(id: string, userId: string): Promise<import("./schemas/notification.schema").Notification>;
    markAllAsRead(userId: string): Promise<{
        modifiedCount: number;
    }>;
}
