import { Injectable } from '@angular/core';
import {Room, RoomService} from './room';

/**
 * Сообщение
 */
export interface Message {
  /**
   * Идентификатор
   */
  id: string;
  /**
   * Содержимое
   */
  text: string;
  /**
   * Отправитель
   */
  sender: string;
  /**
   * Время отправки
   */
  timestamp: Date;
}

/**
 * Информация о чате
 */
export interface ChatInfo {
  /**
   * Идентификатор
   */
  id: string;
  /**
   * Название
   */
  name: string;
  /**
   * Все сообщения
   */
  messages: Message[];
}

@Injectable({ providedIn: 'root' })
export class ChatService {
  private storageKey = 'app-chats';
  chats: ChatInfo[] = [];

  constructor(private roomService: RoomService) {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      this.chats = JSON.parse(saved);
    } else {
      this.initChatsFromRooms();
      this.save();
    }
  }

  private initChatsFromRooms() {
    const rooms = this.roomService.getRooms();
    this.chats = rooms.map(room => ({
      id: room.id,
      name: room.name,
      messages: [
        {
          id: crypto.randomUUID(),
          text: `Добро пожаловать!`,
          sender: 'System',
          timestamp: new Date()
        }
      ]
    }));
  }

  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.chats));
  }

  getChats(): ChatInfo[] {
    return this.chats;
  }

  getMessages(chatId: string): Message[] {
    return this.chats.find(c => c.id === chatId)?.messages || [];
  }

  sendMessage(chatId: string, text: string, sender: string) {
    const chat = this.chats.find(c => c.id === chatId);
    if (!chat) return;
    const msg: Message = {
      id: crypto.randomUUID(),
      text,
      sender,
      timestamp: new Date()
    };
    chat.messages.push(msg);
    this.save();
  }

  /**
   * Добавить чат для новой комнаты
   */
  addRoomChat(room: Room) {
    this.chats.push({
      id: room.id,
      name: room.name,
      messages: [
        {
          id: crypto.randomUUID(),
          text: `Добро пожаловать!`,
          sender: 'System',
          timestamp: new Date()
        }
      ]
    });
    this.save();
  }
}
