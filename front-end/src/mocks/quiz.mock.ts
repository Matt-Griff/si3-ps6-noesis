import { Quiz } from '../models/quiz.model';
import { Question } from '../models/question.model';

export const QUESTION_1: Question = {
  id: '1',
  intitule: 'Quelle est la capitale de la France ?',
  answers: [
    { text: 'Rome', image: 'assets/rome.jpg', isCorrect: false, hidden: false },
    { text: 'Barcelone', image: 'assets/barcelone.jpg', isCorrect: false, hidden: false },
    { text: 'Paris', image: 'assets/paris.jpg', isCorrect: true, hidden: false },
    { text: 'Berlin', image: 'assets/berlin.jpg', isCorrect: false, hidden: false },
    { text: 'Londres', image: 'assets/londres.jpg', isCorrect: false, hidden: false },
    { text: 'Lisbonne', image: 'assets/lisbonne.jpg', isCorrect: false, hidden: false },
    { text: 'Madrid', image: 'assets/madrid.jpg', isCorrect: false, hidden: false },
    { text: 'Amsterdam', image: 'assets/amsterdam.jpg', isCorrect: false, hidden: false }
  ],
  message:'',
  answerChecked: false,
  showValidationButton: false ,
  showNextButton: false,
  numberOfErrors: 0
};

export const QUESTION_2: Question = {
  id: '2',
  intitule: 'Quelle est la durée d’un match de football?',
  answers: [
    { text: '60 minutes', isCorrect: false, hidden: false },
      { text: '30 minutes', isCorrect: false, hidden: false },
      { text: '90 minutes', isCorrect: true, hidden: false },
      { text: '75 minutes', isCorrect: false, hidden: false }
  ],
  message:'',
  answerChecked: false,
  showValidationButton: false ,
  showNextButton: false,
  numberOfErrors: 0
};


export const QUIZ_LIST: Quiz[] = [
  {
    id: '1',
    name: 'Les capitales du monde',
    theme: 'Géographie',
    questions: [QUESTION_1,QUESTION_2],
    withImage: true
  },
  {
    id: '2',
    name: 'Coupe du monde',
    theme: 'football',
    questions: [QUESTION_2],
    withImage: false
  },
];
