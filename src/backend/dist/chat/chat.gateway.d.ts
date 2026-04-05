import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { MessageType } from './schemas/message.schema';
import Redis from 'ioredis';
export declare class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private readonly chatService;
    private readonly redis;
    server: Server;
    constructor(chatService: ChatService, redis: Redis);
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(client: Socket): Promise<void>;
    handleJoinRoom(client: Socket, data: {
        roomId: string;
    }): Promise<{
        event: string;
        data: {
            roomId: string;
        };
    }>;
    handleSendMessage(client: Socket, data: {
        roomId: string;
        content: string;
        type?: MessageType;
    }): Promise<{
        event: string;
        data: import("./schemas/message.schema").Message;
    } | undefined>;
    handleMarkAsRead(client: Socket, data: {
        roomId: string;
    }): Promise<{
        event: string;
        data: {
            roomId: string;
        };
    } | undefined>;
}
