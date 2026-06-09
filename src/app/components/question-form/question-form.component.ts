import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Question } from '../../models/question.model';

@Component({
  selector: 'app-question-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './question-form.html'
})
export class QuestionFormComponent {
  // ส่งข้อมูลคำถามไปให้ Parent Component
  @Output() onSaveQuestion = new EventEmitter<Question>();

  questionText: string = '';
  choices: string[] = ['', ''];
  correctAnswerIndex: number | null = null;

  addChoice() {
    this.choices.push('');
  }

  removeChoice(index: number) {
    if (this.choices.length > 2) {
      this.choices.splice(index, 1);
      if (this.correctAnswerIndex === index) {
        this.correctAnswerIndex = null;
      } else if (this.correctAnswerIndex !== null && this.correctAnswerIndex > index) {
        this.correctAnswerIndex--;
      }
    }
  }

  submitForm() {
    if (!this.questionText.trim()) {
      alert('กรุณากรอกโจทย์คำถาม');
      return;
    }
    if (this.choices.some(choice => !choice.trim())) {
      alert('กรุณากรอกข้อความในตัวเลือกให้ครบทุกช่อง');
      return;
    }
    if (this.correctAnswerIndex === null) {
      alert('กรุณาเลือกคำตอบที่ถูกต้อง 1 ข้อ');
      return;
    }

    const newQuestion: Question = {
      id: Date.now(),
      text: this.questionText,
      choices: [...this.choices],
      correctAnswerIndex: this.correctAnswerIndex
    };

    // Emit ค่าออกไปข้างนอก
    this.onSaveQuestion.emit(newQuestion);
    this.resetForm();
  }

  resetForm() {
    this.questionText = '';
    this.choices = ['', ''];
    this.correctAnswerIndex = null;
  }

  // Track focus ของตัวเลือก
  trackByIndex(index: number) {
    return index;
  }
}