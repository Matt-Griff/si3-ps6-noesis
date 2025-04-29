import { Question } from './question.model';

export interface Quiz {
  id: string;
  name: string;
  theme: string;
  description?: string;
  questions: Question[];
  withImage: boolean;
  image: string;
}