import { Component, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NgIf } from '@angular/common';
import {ProfileService, UserProfile} from '../../services/profile';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class Profile {
  @ViewChild('avatarInput') avatarInput!: ElementRef<HTMLInputElement>;

  /**
   * Информация о текущем пользователе
   */
  user: UserProfile;
  /**
   * Фото профиля
   */
  avatarPreview: string | null = null;

  constructor(private cdr: ChangeDetectorRef, private profileService: ProfileService) {
    this.user = this.profileService.getProfile();
    this.avatarPreview = this.user.avatar || null;
  }

  /**
   * Обработка выбора фотографии профиля
   */
  handleAvatarChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.avatarPreview = reader.result as string;
        this.user.avatar = this.avatarPreview;
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(file);
    }
  }

  /**
   * Обработка формы
   */
  submitForm(form: NgForm) {
    if (this.user.name.length < 2) {
      alert('Имя должно быть минимум 2 символа');
      return;
    }
    if (form.valid) {
      this.profileService.saveProfile(this.user);
      alert('Профиль успешно сохранен!');
    } else {
      alert('Исправьте ошибки в форме');
    }
  }
}
