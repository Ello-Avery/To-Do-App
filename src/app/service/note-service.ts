import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NoteService {
  notes: string[] = ['Get to work', 'Pick up groceries', 'Go home', 'Fall asleep'];

  dones: string[] = ['Get up', 'Brush teeth', 'Take a shower', 'Check e-mail', 'Walk dog'];

  addNote(text: string) {
    this.notes.push(text);
  }

  deleteNote(index: number) {
    this.notes.splice(index, 1);
  }
}
