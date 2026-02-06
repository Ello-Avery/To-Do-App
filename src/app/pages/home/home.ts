import { Component, inject } from '@angular/core';
import { Header } from '../../components/header/header';
import { NoteService } from '../../service/note-service';
import { FormsModule } from '@angular/forms';
import {
  CdkDrag,
  CdkDragDrop,
  CdkDropList,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-home',
  imports: [Header, FormsModule, CdkDrag, CdkDropList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  db = inject(NoteService);

  text = '';

  addNote() {
    this.db.addNote(this.text);
    this.text = '';
  }

  drop(event: CdkDragDrop<string[]>) {
    if (event.previousContainer === event.container) {
      console.log(event.previousContainer);
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
      console.log(event);
    }
  }

  // checkforDelete(container) {
  //   if(container === "done") {
  //     this.db.deleteNote(constain)
  //   }
}
