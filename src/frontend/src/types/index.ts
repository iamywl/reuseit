export interface User {
  id: string;
  email: string;
  nickname: string;
  profileImage?: string;
  university: string;
  department: string;
  entranceYear: number;
  mannerTemp: number;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  category: Category;
  condition: ProductCondition;
  tradeType: TradeType;
  status: ProductStatus;
  seller: User;
  university: string;
  wishCount: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  parentId?: string;
  children?: Category[];
}

export interface ChatRoom {
  id: string;
  product: Product;
  buyer: User;
  seller: User;
  lastMessage?: Message;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  chatRoomId: string;
  senderId: string;
  content: string;
  type: MessageType;
  isRead: boolean;
  createdAt: string;
}

export interface Transaction {
  id: string;
  product: Product;
  buyer: User;
  seller: User;
  status: TransactionStatus;
  price: number;
  completedAt?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  transaction: Transaction;
  reviewer: User;
  reviewee: User;
  rating: number;
  content: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  link?: string;
  createdAt: string;
}

export type ProductCondition =
  | "새상품"
  | "거의새것"
  | "사용감적음"
  | "사용감있음"
  | "사용감많음";

export type TradeType = "직거래" | "택배" | "둘다";

export type ProductStatus = "판매중" | "예약중" | "판매완료";

export type MessageType = "text" | "image" | "system";

export type TransactionStatus =
  | "진행중"
  | "완료"
  | "취소";

export type NotificationType =
  | "chat"
  | "wish"
  | "price_drop"
  | "review"
  | "system";
