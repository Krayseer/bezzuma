import { Component, OnInit } from '@angular/core';
import {ChatInfo, ChatService} from '../../services/chat';
import {FormsModule} from '@angular/forms';
import {DatePipe, NgForOf, NgIf} from '@angular/common';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.html',
  imports: [
    FormsModule,
    NgIf,
    NgForOf,
    DatePipe
  ],
  styleUrls: ['./chat.scss']
})
export class Chat implements OnInit {
  /**
   * Все чаты
   */
  chats: ChatInfo[] = [];
  /**
   * Выбранный чат
   */
  selectedChat: ChatInfo | null = null;
  /**
   * Текст нового сообщения
   */
  newMessage = '';

  constructor(protected chatService: ChatService) {}

  ngOnInit(): void {
    this.chats = this.chatService.getChats();
  }

  /**
   * Выбрать чат
   */
  selectChat(chat: ChatInfo) {
    this.selectedChat = chat;
  }

  /**
   * Отправить сообщение
   */
  sendMessage() {
    if (!this.selectedChat || !this.newMessage.trim()) {
      return;
    }
    this.chatService.sendMessage(this.selectedChat.id, this.newMessage.trim(), 'You');
    this.newMessage = '';
    this.selectedChat = this.chatService.getChats().find(c => c.id === this.selectedChat?.id) || null;
  }
}
