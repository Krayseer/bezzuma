import { Component, OnInit } from '@angular/core';
import {Room, RoomService} from '../../services/room';
import {NgForOf, NgIf} from '@angular/common';
import {FormsModule, NgForm} from '@angular/forms';

@Component({
  selector: 'app-rooms',
  templateUrl: './rooms.html',
  imports: [
    NgForOf,
    FormsModule,
    NgIf
  ],
  styleUrls: ['./rooms.scss']
})
export class Rooms implements OnInit {
  rooms: Room[] = [];
  newRoomName: string = '';
  showAddRoomModal = false;

  constructor(private roomService: RoomService) { }

  ngOnInit(): void {
    this.rooms = this.roomService.getRooms();
  }

  joinRoom(room: Room) {
    console.log(`Присоединились к комнате: ${room.name}`);
  }

  openAddRoomModal() {
    this.showAddRoomModal = true;
  }

  closeAddRoomModal() {
    this.showAddRoomModal = false;
  }

  addRoom(form: NgForm) {
    form.control.markAllAsTouched();
    if (!form.valid) {
      return;
    }

    const newRoom = this.roomService.addRoom(this.newRoomName);
    this.rooms.push(newRoom);

    this.newRoomName = '';
    form.resetForm();
    this.closeAddRoomModal();
  }

  deleteRoom(room: Room) {
    if (confirm(`Удалить комнату "${room.name}"?`)) {
      this.roomService.deleteRoom(room.id);
      this.rooms = this.rooms.filter(r => r.id !== room.id);
    }
  }

}
