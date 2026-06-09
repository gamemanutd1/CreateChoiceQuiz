
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuestionFormComponent } from '../app/components/question-form/question-form.component';
import { QuestionListComponent } from '../app/components/question-list/question-list.component';
import { Question } from './models/question.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, QuestionFormComponent, QuestionListComponent],
  templateUrl: './app.html'
})
export class App {
  // Array State เก็บชุดข้อสอบ
  quizQuestions: Question[] = [];

  // Event เก็บคำถามเข้า
  handleSaveQuestion(newQuestion: Question) {
    this.quizQuestions.push(newQuestion);
  }

  // Event ลบคำถาม
  handleDeleteQuestion(id: number) {
    this.quizQuestions = this.quizQuestions.filter(q => q.id !== id);
  }
}