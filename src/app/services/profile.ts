import { Injectable } from '@angular/core';

/**
 * Профиль пользователя
 */
export interface UserProfile {
  /**
   * Имя
   */
  name: string;
  /**
   * Почта
   */
  email: string;
  /**
   * Номер телефона
   */
  phone?: string;
  /**
   * Пароль
   */
  password?: string;
  /**
   * Фото профиля
   */
  avatar?: string | null;
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private storageKey = 'app-user-profile';

  constructor() {}

  /**
   * Сохраняет профиль пользователя в localStorage
   */
  saveProfile(profile: UserProfile) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(profile));
    } catch (err) {
      console.error('Ошибка сохранения профиля:', err);
    }
  }

  /**
   * Получает профиль пользователя из localStorage
   */
  getProfile(): UserProfile {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      return JSON.parse(data);
    }
    return {
      name: '',
      email: '',
      phone: '',
      password: '',
      avatar: null
    };
  }

  /**
   * Сбрасывает профиль (очистка localStorage)
   */
  clearProfile() {
    localStorage.removeItem(this.storageKey);
  }
}
