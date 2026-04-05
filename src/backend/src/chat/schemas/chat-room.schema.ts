import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true, collection: 'chat_rooms' })
export class ChatRoom extends Document {
  @Prop({ required: true })
  productId!: string;

  @Prop({ type: [String], required: true })
  participants!: string[];

  @Prop({ default: '' })
  lastMessage!: string;

  @Prop({ type: Date })
  lastMessageAt!: Date;
}

export const ChatRoomSchema = SchemaFactory.createForClass(ChatRoom);

ChatRoomSchema.index({ participants: 1 });
ChatRoomSchema.index({ productId: 1, participants: 1 });
