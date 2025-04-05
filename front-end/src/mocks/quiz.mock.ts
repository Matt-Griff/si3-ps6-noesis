import { Quiz } from '../models/quiz.model';
import { Question } from '../models/question.model';

export const QUESTION_CAPITALE: Question = {
  id: '1',
  intitule: 'Quelle est la capitFFFale de la France ?',
  answers: [
    {
      intitule: 'Rome',
      img: './assets/rome.jpg',
      isCorrect: false,
    },
    {
      intitule: 'Paris',
      img: './assets/paris.jpg',
      isCorrect: true,
    },    {
      intitule: 'Barcelona',
      img: './assets/barcelone.jpg',
      isCorrect: false,
    }
  ]
};

export const QUESTION_CAPITALE_2: Question = {
  id: '2',
  intitule: 'Quelle est la question 2',
  answers: [
    {
      intitule: 'Rome 2',
      img: './assets/rome.jpg',
      isCorrect: false,
    },
    {
      intitule: 'Paris 2',
      img: './assets/paris.jpg',
      isCorrect: true,
    },   
  ]
};


export const QUIZ_LIST: Quiz[] = [
  {
    id: '1',
    name: 'Les capitales du monde',
    theme: 'Géographie',
    questions: [QUESTION_CAPITALE,QUESTION_CAPITALE_2],
  },
  {
    id: '2',
    name: 'Coupe du monde',
    theme: 'football',
    questions: [],
  },
];
