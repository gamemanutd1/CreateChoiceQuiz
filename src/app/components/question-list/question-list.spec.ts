import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuestionListComponent } from './question-list.component';
import { Question } from '../../models/question.model';

describe('QuestionListComponent', () => {
  let component: QuestionListComponent;
  let fixture: ComponentFixture<QuestionListComponent>;

  // ข้อมูลจำลองสำหรับส่งให้ Component ฝั่ง List แสดงผล
  const mockQuestions: Question[] = [
    { id: 101, text: 'ข้อที่หนึ่ง', choices: ['ก', 'ข'], correctAnswerIndex: 0 },
    { id: 102, text: 'ข้อที่สอง', choices: ['ค', 'ง'], correctAnswerIndex: 1 }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionListComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(QuestionListComponent);
    component = fixture.componentInstance;
  });

  it('ควรแสดงกล่องข้อความแจ้งเตือน (Empty State) เมื่อยังไม่มีข้อมูลข้อสอบ', () => {
    component.questions = [];
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('ยังไม่มีการสร้างข้อสอบในระบบ');
  });

  it('ควรแสดงรายการข้อสอบตามจำนวนชุดข้อมูลที่ถูกส่งผ่าน @Input()', () => {
    component.questions = mockQuestions;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    // ตรวจสอบว่าโจทย์ข้อสอบทั้ง 2 ข้อโผล่ขึ้นไปบนจอภาพ HTML จริง
    expect(compiled.textContent).toContain('ข้อที่หนึ่ง');
    expect(compiled.textContent).toContain('ข้อที่สอง');
    
    // ตรวจสอบจำนวนกล่องข้อสอบว่าขึ้นมา 2 ชุด
    const questionBoxes = compiled.querySelectorAll('.p-5');
    expect(questionBoxes.length).toBe(2);
  });
});