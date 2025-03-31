import { Quiz } from '../models/quiz.model';


export const QUIZ_LIST: Quiz[] = [
  {
    id: '1',
    name: 'Les capitales du monde',
    theme: 'Géographie',
    questions: [
      {
        id: '1',
        label: 'Quelle est la capitale de la France ?',
        answers: [
         
        ],
      },
      {
        id: '2',
        label: 'Quelle est la capitale de l\'Espagne ?',
        answers: [
         
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'Coupe du monde',
    theme: 'football',
    questions: [],
  },
];