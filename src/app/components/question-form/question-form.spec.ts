import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { QuestionFormComponent } from './question-form.component';

describe('QuestionFormComponent', () => {
  let component: QuestionFormComponent;
  let fixture: ComponentFixture<QuestionFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionFormComponent, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(QuestionFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('ฟอร์มเริ่มต้นควรมีตัวเลือกว่าง 2 ข้อ', () => {
    expect(component.choices.length).toBe(2);
    expect(component.choices).toEqual(['', '']);
  });

  it('ควรเพิ่มตัวเลือกใหม่เข้าไปในอาร์เรย์ได้เมื่อกด addChoice()', () => {
    component.addChoice();
    expect(component.choices.length).toBe(3);
    expect(component.choices[2]).toBe('');
  });

  it('ควรลบตัวเลือกได้ และไม่อนุญาตให้ลบจนเหลือต่ำกว่า 2 ข้อ', () => {
    component.addChoice(); // เพิ่มจนกลายเป็น 3
    component.removeChoice(2);
    expect(component.choices.length).toBe(2);

    // ลองลบอีกครั้งตอนเหลือ 2 ข้อ
    component.removeChoice(1);
    expect(component.choices.length).toBe(2); // ต้องยังคงเหลือ 2 เท่าเดิม
  });

  it('ควรรีเซ็ตเฉลยคำตอบหากตัวเลือกที่โดนลบเป็นข้อที่เลือกถูกไว้พอดี', () => {
    component.addChoice(); // มี 3 ข้อ (Index: 0, 1, 2)
    component.correctAnswerIndex = 2; // เลือกข้อสุดท้ายถูก

    component.removeChoice(2); // ลบข้อที่ 2 ออกไป
    expect(component.correctAnswerIndex).toBeNull(); // ต้องโดนรีเซ็ตเป็น null
  });
});