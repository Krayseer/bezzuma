import { Injectable } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';

/**
 * Комната
 */
export interface Room {
  /**
   * Идентификатор комнаты
   */
  id: string;
  /**
   * Название комнаты
   */
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class RoomService {
  /**
   * Ключ, по которому хранятся данные в localStorage
   */
  private storageKey = 'app_rooms';
  /**
   * Список всех комнат
   */
  private rooms: Room[] = [];

  constructor() {
    this.loadRooms();
  }

  /**
   * Получить все комнаты
   */
  getRooms(): Room[] {
    return [...this.rooms];
  }

  /**
   * Добавить новую комнату и обновить localStorage
   */
  addRoom(name: string): Room {
    const newRoom: Room = { id: uuidv4(), name };
    this.rooms.push(newRoom);
    this.saveRooms();
    return newRoom;
  }

  /**
   * Удалить комнату
   *
   * @param id идентификатор комнаты
   */
  deleteRoom(id: string) {
    this.rooms = this.rooms.filter(r => r.id !== id);
    this.saveRooms();
  }

  /**
   * Загрузка комнат из localStorage. Если их там нет, то инициализируем
   */
  private loadRooms() {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      try {
        this.rooms = JSON.parse(data);
      } catch (e) {
        console.error('Ошибка при обработке localStorage', e);
        this.rooms = [];
      }
    }

    if (this.rooms.length === 0) {
      this.rooms = [
        { id: uuidv4(), name: 'Общая комната' },
        { id: uuidv4(), name: 'Проект А' },
        { id: uuidv4(), name: 'Проект B' },
        { id: uuidv4(), name: 'Техническая поддержка' },
      ];
      this.saveRooms();
    }
  }

  /**
   * Сохранение комнат в localStorage
   */
  private saveRooms() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.rooms));
  }

}
