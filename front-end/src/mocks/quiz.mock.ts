import { Quiz } from '../models/quiz.model';
import { Question } from '../models/question.model';

export const QUESTION_1: Question = {
  id: '1',
  intitule: 'Quelle est la capitale de la France ?',
  answers: [
    { text: 'Rome', image: 'https://shorturl.at/m7CIA', isCorrect: false, hidden: false, id : '1' },
    { text: 'Barcelone', image: 'https://shorturl.at/Yki5W', isCorrect: false, hidden: false , id : '2' },
    { text: 'Paris', image: 'https://shorturl.at/DSBH8', isCorrect: true, hidden: false , id : '3' },
    { text: 'Berlin', image: 'https://shorturl.at/dWhNb', isCorrect: false, hidden: false , id : '4' },
    { text: 'Londres', image: 'https://shorturl.at/JRK4H', isCorrect: false, hidden: false , id : '5' },
    { text: 'Lisbonne', image: 'https://media.routard.com/image/62/8/lisbonne-2.1475628.w430.jpg', isCorrect: false, hidden: false , id : '6' },
    { text: 'Madrid', image: 'https://content.r9cdn.net/rimg/dimg/5f/38/353ec907-ap-MAD-551b0685.jpg', isCorrect: false, hidden: false , id : '7' },
    { text: 'Amsterdam', image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/43/2c/43/les-maison-typiques-a.jpg', isCorrect: false, hidden: false , id : '8' }
  ],
  message:'',
  hint:'Le nom commence par un P',
  answerChecked: false,
  showValidationButton: false ,
  showNextButton: false,
  numberOfErrors: 0
};

export const QUESTION_6: Question = {
  id: '2',
  intitule: 'Quelle est la capitale de l’Italie ?',
  answers: [
    { text: 'Milan', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Milan_Cathedral_from_Piazza_del_Duomo.jpg/280px-Milan_Cathedral_from_Piazza_del_Duomo.jpg', isCorrect: false, hidden: false , id : '1' },
    { text: 'Naples', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlT8jKbDfaLpRhPHRjDdKUgk1SFuAVdcXCdA&s', isCorrect: false, hidden: false , id : '2' },
    { text: 'Rome', image: 'https://shorturl.at/m7CIA', isCorrect: true, hidden: false , id : '3' },
    { text: 'Venise', image: 'https://www.trace-ta-route.com/wp-content/uploads/2023/05/Venise-Grand-Canal-Ponte-Accademia-1-Trace-Ta-Route-blog-voyage.jpg', isCorrect: false, hidden: false , id : '4' }
  ],
  message: '',
  hint: 'Un autre pays est présent dans la ville',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0
};

export const QUESTION_4: Question = {
  id: '4',
  intitule: 'Dans quel pays se trouve le désert du Sahara ?',
  answers: [
    { text: 'Arabie Saoudite', image: 'https://ulysse.com/news/wp-content/uploads/2024/10/Arabie-Saoudite-El-Mukaab.jpg', isCorrect: false, hidden: false , id : '1' },
    { text: 'Égypte', image: 'https://img-4.linternaute.com/WTvfQ_8j8ac4jshG1vBidctBwc8=/660x366/smart/305a4e87618243c49c4e2f17f3b390a7/ccmcms-linternaute/18061072.jpg', isCorrect: true, hidden: false , id : '2' },
    { text: 'Inde', image: 'https://lh3.googleusercontent.com/proxy/d7ujjpFLMWBhyluB_2WD_3a81MCVIPSIJ92NgjICTkgzNOZS7KN4T7EoWdpAaGYv9m7mzvm8c7BrVXBipQ', isCorrect: false, hidden: false , id : '3' },
    { text: 'Australie', image: 'https://www.cherifaistesvalises.com/wp-content/uploads/2024/04/Australie-villes.jpg.webp', isCorrect: false, hidden: false , id : '4' }
  ],
  message: '',
  hint: 'Le pays est en Afrique',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0
};

export const QUESTION_5: Question = {
  id: '5',
  intitule: 'Quelle ville est célèbre pour sa tour penchée ?',
  answers: [
    { text: 'Pise', image: 'https://static.nationalgeographic.fr/files/styles/image_3200/public/iStock-929861782.webp?w=1600&h=900', isCorrect: true, hidden: false , id : '1' },
    { text: 'Venise', image: 'https://www.trace-ta-route.com/wp-content/uploads/2023/05/Venise-Grand-Canal-Ponte-Accademia-1-Trace-Ta-Route-blog-voyage.jpg', isCorrect: false, hidden: false , id : '2' },
    { text: 'Florence', image: 'https://florencesite.fr/images/florencesite.jpg', isCorrect: false, hidden: false , id : '3' },
    { text: 'Rome', image: 'https://shorturl.at/m7CIA', isCorrect: false, hidden: false , id : '4' }
  ],
  message: '',
  hint: 'La ville a un i dans son nom',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0
};


export const QUESTION_3: Question = {
  id: '3',
  intitule: 'Quel est le plus long fleuve du monde ?',
  answers: [
    { text: 'Amazon', image: 'https://www.larousse.fr/encyclopedie/data/images/1314421-Amazone.jpg', isCorrect: false, hidden: false , id : '1' },
    { text: 'Yangtsé', image: 'https://www.cielchine.com/wp-content/uploads/2019/03/Croisiere-Yangtse-1.jpg', isCorrect: false, hidden: false , id : '2' },
    { text: 'Mississippi', image: 'https://www.mcknight.org/wp-content/uploads/Mississippi-River-Aerial.jpg', isCorrect: false, hidden: false , id : '3' },
    { text: 'Nil', image: 'https://i0.wp.com/lenouveaucenacle.fr/wp-content/uploads/2013/07/nil.jpg?fit=685%2C457', isCorrect: true, hidden: false , id : '4' },
  ],
  message: '',
  hint: 'Le fleuve est en Afrique',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0
};


export const QUESTION_2: Question = {
  id: '2',
  intitule: 'Quelle est la durée d’un match de football?',
  answers: [
    { text: '60 minutes', isCorrect: false, hidden: false , id : '1' },
      { text: '30 minutes', isCorrect: false, hidden: false , id : '2' },
      { text: '90 minutes', isCorrect: true, hidden: false , id : '3' },
      { text: '75 minutes', isCorrect: false, hidden: false , id : '4' }
  ],
  message:'',
  hint:'Une mi-temps dure 45 minutes',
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
    questions: [QUESTION_1,QUESTION_3,QUESTION_4,QUESTION_5,QUESTION_6],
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
