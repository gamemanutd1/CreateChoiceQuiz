export interface Question {
  id: number;
  text: string;
  choices: string[];
  correctAnswerIndex: number | null;
}