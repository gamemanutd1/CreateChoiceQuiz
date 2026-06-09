import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Question } from '../../models/question.model';

@Component({
  selector: 'app-question-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './question-list.html'
})
export class QuestionListComponent {
  // รับลิสต์ข้อสอบมาจาก Parent Component
  @Input() questions: Question[] = [];
  
  // Emit Event ลบข้อสอบไปที่ Parent Component
  @Output() onDeleteQuestion = new EventEmitter<number>();

  delete(id: number) {
    this.onDeleteQuestion.emit(id);
  }
}